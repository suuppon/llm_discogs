# 🚀 빠른 시작 가이드

## 1단계: 필수 요구사항 확인

```bash
# Node.js 버전 확인 (18 이상)
node --version

# npm 버전 확인
npm --version
```

## 2단계: Discogs API 토큰 발급

1. https://www.discogs.com 회원가입/로그인
2. https://www.discogs.com/settings/developers 접속
3. "Generate new token" 버튼 클릭
4. 토큰 복사 (예: `ABcd1234EFgh5678IJkl9012MNop3456QRst`)

## 3단계: 프로젝트 설정

### Backend 설정

```bash
cd server
npm install
cp .env.example .env
```

`.env` 파일을 열고 토큰 입력:
```
DISCOGS_TOKEN=여기에_실제_토큰_붙여넣기
PORT=3000
CLIENT_URL=http://localhost:5173
```

### Frontend 설정

```bash
cd client
npm install
```

## 4단계: 서버 실행

### 방법 1: 터미널 2개 사용 (권장)

**터미널 1 (Backend):**
```bash
cd server
npm run dev
```

**터미널 2 (Frontend):**
```bash
cd client
npm run dev
```

### 방법 2: 백그라운드 실행

**Backend를 백그라운드로 실행:**
```bash
cd server
npm run dev &
```

**Frontend 실행:**
```bash
cd ../client
npm run dev
```

## 5단계: 브라우저 접속

브라우저에서 http://localhost:5173 접속

## 🎯 사용 방법

1. 검색창에 아티스트명 또는 앨범명 입력
2. 검색 타입 선택 (Release/Master/Artist)
3. "검색" 버튼 클릭
4. 결과 중 원하는 앨범 클릭하여 상세 정보 확인

## 🛠️ 문제 해결

### 포트가 이미 사용 중인 경우

**Backend (3000번 포트):**
```bash
# 사용 중인 프로세스 찾기
lsof -i :3000

# 프로세스 종료
kill -9 [PID]
```

**Frontend (5173번 포트):**
```bash
# 사용 중인 프로세스 찾기
lsof -i :5173

# 프로세스 종료
kill -9 [PID]
```

### Discogs API 에러

- `.env` 파일에 토큰이 올바르게 입력되었는지 확인
- 토큰이 유효한지 Discogs 설정 페이지에서 확인
- 서버를 재시작 (Ctrl+C 후 `npm run dev`)

### CORS 에러

- Backend가 실행 중인지 확인
- `.env`의 `CLIENT_URL`이 올바른지 확인

## 📝 추가 명령어

### 프로덕션 빌드

**Backend:**
```bash
cd server
npm run build
npm start
```

**Frontend:**
```bash
cd client
npm run build
npm run preview
```

### 개발 모드에서 종료

- Ctrl+C (Windows/Linux) 또는 Cmd+C (Mac)

## 🎉 완료!

이제 Discogs LP Search Tool을 사용할 수 있습니다!
