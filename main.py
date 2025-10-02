# main.py
import os, time, uuid, urllib.parse
from pathlib import Path
from typing import Optional, Dict

from dotenv import load_dotenv
from fastapi import FastAPI, Request, Form
from fastapi.responses import RedirectResponse, JSONResponse, PlainTextResponse, HTMLResponse
from starlette.middleware.sessions import SessionMiddleware
from fastapi.templating import Jinja2Templates
from fastapi import status
import requests

# ====== Paths & .env ======
BASE = Path(__file__).resolve().parent
ENV_PATH = BASE / ".env"
load_dotenv(ENV_PATH)

# ====== Config: Discogs (OAuth 1.0a) ======
DISCOGS = {
    "REQUEST_TOKEN_URL": "https://api.discogs.com/oauth/request_token",
    "AUTHORIZE_URL":     "https://discogs.com/oauth/authorize",
    "ACCESS_TOKEN_URL":  "https://api.discogs.com/oauth/access_token",
    "IDENTITY_URL":      "https://api.discogs.com/oauth/identity",
    "API_BASE":          "https://api.discogs.com",
}
APP = {
    "KEY":     os.getenv("DISCOGS_KEY"),
    "SECRET":  os.getenv("DISCOGS_SECRET"),
    "CB_URL":  os.getenv("CALLBACK_URL", "http://localhost:8000/auth/discogs/callback"),
    "UA":      os.getenv("USER_AGENT", "MyDiscogsApp/1.0 (+http://localhost)"),
    "AFTER":   os.getenv("FRONTEND_AFTER_LOGIN", "http://localhost:8000/"),
}

app = FastAPI()
app.add_middleware(
    SessionMiddleware,
    secret_key=os.getenv("SESSION_SECRET", "dev-secret"),
    same_site="lax",
    https_only=False,
)

templates = Jinja2Templates(directory=str(BASE / "templates"))

# ====== Helpers ======
def enc(s: str) -> str:
    return urllib.parse.quote(s, safe="")

def oauth_header_plaintext(
    consumer_key: str,
    consumer_secret: str,
    token: Optional[str] = None,
    token_secret: Optional[str] = None,
    extra: Optional[Dict[str, str]] = None,
    callback: Optional[str] = None,
) -> str:
    # Discogs OAuth 1.0a PLAINTEXT — signature 이중 인코딩 금지
    params = {
        "oauth_consumer_key": consumer_key,
        "oauth_nonce": uuid.uuid4().hex,
        "oauth_signature_method": "PLAINTEXT",
        "oauth_timestamp": str(int(time.time())),
    }
    if token:
        params["oauth_token"] = token
    if callback:
        params["oauth_callback"] = callback
    if extra:
        params.update(extra)

    sig = f"{enc(consumer_secret)}&"
    if token_secret:
        sig += enc(token_secret)
    params["oauth_signature"] = sig

    parts = []
    for k, v in params.items():
        if k == "oauth_signature":
            parts.append(f'{k}="{v}"')  # 재인코딩 금지
        else:
            parts.append(f'{k}="{enc(str(v))}"')
    return "OAuth " + ", ".join(parts)

# ====== Pages ======
@app.get("/", response_class=HTMLResponse)
def index(request: Request, msg: str | None = None, err: str | None = None):
    # 연결 상태/유저네임을 템플릿에 넘김
    ut = request.session.get("user_token")
    username = request.session.get("discogs_username")
    return templates.TemplateResponse(
        "index.html",
        {
            "request": request,
            "connected": bool(ut),
            "username": username,
            "msg": msg,
            "err": err,
        },
    )

# ====== Auth Flow ======
@app.get("/auth/discogs/login")
def discogs_login(request: Request):
    if not APP["KEY"] or not APP["SECRET"]:
        return PlainTextResponse("Missing DISCOGS_KEY or DISCOGS_SECRET (.env 확인)", status_code=500)

    headers = {
        "Content-Type": "application/x-www-form-urlencoded",
        "User-Agent": APP["UA"],
        "Authorization": oauth_header_plaintext(APP["KEY"], APP["SECRET"], callback=APP["CB_URL"]),
    }
    r = requests.get(DISCOGS["REQUEST_TOKEN_URL"], headers=headers, timeout=15)
    if r.status_code != 200:
        return PlainTextResponse(f"{r.status_code}\n{r.text}", status_code=r.status_code)

    params = dict(urllib.parse.parse_qsl(r.text))
    request.session["req_token"] = {
        "oauth_token": params.get("oauth_token"),
        "oauth_token_secret": params.get("oauth_token_secret"),
    }

    auth_url = f'{DISCOGS["AUTHORIZE_URL"]}?oauth_token={params.get("oauth_token")}'
    return RedirectResponse(auth_url, status_code=status.HTTP_302_FOUND)

@app.get("/auth/discogs/callback")
def discogs_callback(request: Request, oauth_token: str | None = None, oauth_verifier: str | None = None):
    req_tok = request.session.get("req_token")
    if not (oauth_token and oauth_verifier and req_tok):
        return RedirectResponse("/?err=Invalid+Discogs+flow", status_code=302)

    headers = {
        "Content-Type": "application/x-www-form-urlencoded",
        "User-Agent": APP["UA"],
        "Authorization": oauth_header_plaintext(
            APP["KEY"], APP["SECRET"],
            token=oauth_token,
            token_secret=req_tok.get("oauth_token_secret"),
            extra={"oauth_verifier": oauth_verifier},
        ),
    }
    r = requests.post(DISCOGS["ACCESS_TOKEN_URL"], headers=headers, timeout=15)
    if r.status_code != 200:
        # 실패 이유 그대로 보여주면 디버깅 쉬움
        return RedirectResponse(f"/?err={urllib.parse.quote(r.text)}", status_code=302)

    params = dict(urllib.parse.parse_qsl(r.text))
    # 세션 저장 (운영: DB 저장 권장)
    request.session["user_token"] = {
        "oauth_token": params.get("oauth_token"),
        "oauth_token_secret": params.get("oauth_token_secret"),
    }

    # username 확보해서 폼에서 자동 사용하도록 세션에 저장
    headers_id = {
        "User-Agent": APP["UA"],
        "Authorization": oauth_header_plaintext(
            APP["KEY"], APP["SECRET"],
            token=params.get("oauth_token"),
            token_secret=params.get("oauth_token_secret"),
        ),
    }
    rid = requests.get(DISCOGS["IDENTITY_URL"], headers=headers_id, timeout=15)
    if rid.status_code == 200:
        j = rid.json()
        request.session["discogs_username"] = j.get("username")

    return RedirectResponse(APP["AFTER"], status_code=302)


@app.get("/callback")
def compat_callback_bridge(request: Request):
    # 들어온 쿼리스트링(oauth_token, oauth_verifier)을 그대로 붙여서
    # 우리가 쓰는 공식 라우트로 넘깁니다.
    return RedirectResponse(f"/auth/discogs/callback?{request.url.query}")

@app.get("/auth/status")
def auth_status(request: Request):
    ut = request.session.get("user_token")
    return JSONResponse({"connected": bool(ut), "username": request.session.get("discogs_username")})

# ====== Read Identity (디버깅용) ======
@app.get("/me")
def me(request: Request):
    ut = request.session.get("user_token")
    if not ut:
        return JSONResponse({"connected": False}, status_code=401)

    headers = {
        "User-Agent": APP["UA"],
        "Authorization": oauth_header_plaintext(
            APP["KEY"], APP["SECRET"],
            token=ut["oauth_token"], token_secret=ut["oauth_token_secret"]
        ),
    }
    r = requests.get(DISCOGS["IDENTITY_URL"], headers=headers, timeout=15)
    if r.status_code != 200:
        return PlainTextResponse(f"{r.status_code}\n{r.text}", status_code=r.status_code)
    return JSONResponse({"connected": True, "identity": r.json()})

# ====== Add to Collection (폼 전용: 세션의 username 사용) ======
@app.post("/collection/add")
def add_to_collection_form(
    request: Request,
    release_id: int = Form(...),
    folder_id: int = Form(1),
):
    ut = request.session.get("user_token")
    username = request.session.get("discogs_username")
    if not ut:
        return RedirectResponse("/?err=Login+first", status_code=302)
    if not username:
        return RedirectResponse("/?err=No+username+in+session", status_code=302)

    url = f'{DISCOGS["API_BASE"]}/users/{urllib.parse.quote(username)}/collection/folders/{folder_id}/releases/{release_id}'
    headers = {
        "User-Agent": APP["UA"],
        "Content-Type": "application/json",
        "Authorization": oauth_header_plaintext(
            APP["KEY"], APP["SECRET"],
            token=ut["oauth_token"], token_secret=ut["oauth_token_secret"]
        ),
    }
    r = requests.post(url, headers=headers, timeout=15)

    if r.status_code in (200, 201):
        return RedirectResponse(f"/?msg=Added+release+{release_id}+to+folder+{folder_id}", status_code=302)
    # 실패 본문 그대로 표기
    return RedirectResponse(f"/?err={urllib.parse.quote(r.text)}", status_code=302)

# ====== 기존 API 유지 (요청대로) ======
@app.post("/collection/add/{username}/{release_id}")
def add_to_collection_api(request: Request, username: str, release_id: int, folder_id: int = 1):
    ut = request.session.get("user_token")
    if not ut:
        return PlainTextResponse("Unauthorized", status_code=401)

    url = f'{DISCOGS["API_BASE"]}/users/{urllib.parse.quote(username)}/collection/folders/{folder_id}/releases/{release_id}'
    headers = {
        "User-Agent": APP["UA"],
        "Content-Type": "application/json",
        "Authorization": oauth_header_plaintext(
            APP["KEY"], APP["SECRET"],
            token=ut["oauth_token"], token_secret=ut["oauth_token_secret"]
        ),
    }
    r = requests.post(url, headers=headers, timeout=15)
    return PlainTextResponse(r.text, status_code=r.status_code)

# ====== Logout (옵션) ======
@app.get("/logout")
def logout(request: Request):
    request.session.clear()
    return RedirectResponse("/", status_code=302)