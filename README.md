# Discogs LP Release Search Tool

Discogs API를 활용하여 LP(바이닐 레코드)의 릴리즈 정보를 검색하는 웹 애플리케이션입니다.

## 🚀 기술 스택

### Frontend
- **React** with TypeScript
- **Vite** - 빠른 개발 환경
- **CSS Modules** - 스타일링

### Backend
- **Node.js** with TypeScript
- **Express** - RESTful API 서버
- **Discogs API** - 음반 정보 검색

## 📁 프로젝트 구조

```
llm_discogs/
├── client/                 # React 프론트엔드
│   ├── src/
│   │   ├── components/    # React 컴포넌트
│   │   ├── services/      # API 통신 로직
│   │   ├── types/         # TypeScript 타입 정의
│   │   ├── App.tsx        # 메인 앱 컴포넌트
│   │   └── main.tsx       # 엔트리 포인트
│   ├── public/            # 정적 파일
│   └── package.json
├── server/                # Node.js 백엔드
│   ├── src/
│   │   ├── routes/        # API 라우트
│   │   ├── services/      # Discogs API 연동
│   │   ├── types/         # TypeScript 타입 정의
│   │   └── index.ts       # 서버 엔트리 포인트
│   └── package.json
└── README.md
```

## 🔧 설치 및 실행

### 사전 요구사항
- **Node.js** 18+ 
- **npm** or **yarn**
- **Discogs API Token** → [발급받기](https://www.discogs.com/settings/developers)

### 1️⃣ Discogs API 토큰 발급

1. [Discogs 개발자 설정](https://www.discogs.com/settings/developers)에 접속
2. "Generate new token" 클릭
3. 발급된 토큰 복사

### 2️⃣ Backend 설정

```bash
# 서버 디렉토리로 이동
cd server

# 의존성 설치
npm install

# .env 파일 생성
cp .env.example .env

# .env 파일을 열어 토큰 입력
# DISCOGS_TOKEN=your_actual_token_here
```

**server/.env** 파일 내용:
```env
DISCOGS_TOKEN=your_actual_token_here
PORT=3000
CLIENT_URL=http://localhost:5173
```

### 3️⃣ Frontend 설정

```bash
# 클라이언트 디렉토리로 이동
cd client

# 의존성 설치
npm install
```

### 4️⃣ 실행

**터미널 1 - Backend 서버 실행:**
```bash
cd server
npm run dev
```
✅ 서버가 `http://localhost:3000`에서 실행됩니다.

**터미널 2 - Frontend 개발 서버 실행:**
```bash
cd client
npm run dev
```
✅ 프론트엔드가 `http://localhost:5173`에서 실행됩니다.

브라우저에서 `http://localhost:5173` 접속!

## 📖 주요 기능

- [ ] LP 제목으로 릴리즈 검색
- [ ] 아티스트명으로 검색
- [ ] 릴리즈 상세 정보 조회
- [ ] 트랙리스트 확인
- [ ] 이미지 갤러리 보기

## 🔍 API 엔드포인트

### `GET /api/search`
LP 릴리즈 검색

**Query Parameters:**
- `q`: 검색어 (필수)
- `type`: 검색 타입 (release, master, artist)
- `page`: 페이지 번호 (기본값: 1)

**Response:**
```json
{
  "results": [...],
  "pagination": {...}
}
```

### `GET /api/release/:id`
릴리즈 상세 정보 조회

**Response:**
```json
{
  "id": 123456,
  "title": "Album Title",
  "artists": [...],
  "tracklist": [...],
  "images": [...]
}
```

## 📝 개발 상태

현재 프로젝트는 초기 설정 단계입니다.

## 📄 라이선스

ISC

