# 프로젝트 구조

```
llm_discogs/
├── README.md                        # 프로젝트 설명 문서
├── .gitignore                       # Git 무시 파일
├── main.py                          # Python 스크립트 (기존)
│
├── server/                          # Node.js + TypeScript 백엔드
│   ├── src/
│   │   ├── index.ts                # 서버 엔트리 포인트
│   │   ├── routes/
│   │   │   └── search.ts           # API 라우트 (검색, 릴리즈 상세)
│   │   ├── services/
│   │   │   └── discogsService.ts   # Discogs API 서비스
│   │   └── types/
│   │       └── discogs.ts          # TypeScript 타입 정의
│   ├── package.json
│   ├── tsconfig.json
│   ├── .env.example                # 환경 변수 예시
│   └── .gitignore
│
└── client/                          # React + TypeScript 프론트엔드
    ├── public/                      # 정적 파일
    ├── src/
    │   ├── main.tsx                # React 엔트리 포인트
    │   ├── App.tsx                 # 메인 앱 컴포넌트
    │   ├── App.css                 # 앱 스타일
    │   ├── index.css               # 글로벌 스타일
    │   ├── components/
    │   │   ├── SearchBar.tsx       # 검색 바 컴포넌트
    │   │   ├── SearchBar.css
    │   │   ├── SearchResults.tsx   # 검색 결과 리스트
    │   │   ├── SearchResults.css
    │   │   ├── ReleaseDetail.tsx   # 릴리즈 상세 정보
    │   │   └── ReleaseDetail.css
    │   ├── services/
    │   │   └── api.ts              # API 통신 로직
    │   └── types/
    │       └── discogs.ts          # TypeScript 타입 정의
    ├── index.html                  # HTML 템플릿
    ├── package.json
    ├── tsconfig.json
    ├── tsconfig.node.json
    ├── vite.config.ts              # Vite 설정
    └── .gitignore
```

## 주요 파일 설명

### Backend (server/)

**`src/index.ts`**
- Express 서버 초기화
- CORS 설정
- 라우트 연결
- 서버 시작

**`src/routes/search.ts`**
- `/api/search` - LP 검색 엔드포인트
- `/api/release/:id` - 릴리즈 상세 정보
- `/api/master/:id` - 마스터 릴리즈 정보

**`src/services/discogsService.ts`**
- Discogs API와 통신
- 검색, 릴리즈 조회 로직
- API 토큰 관리

**`src/types/discogs.ts`**
- Discogs API 응답 타입 정의
- 검색 결과, 릴리즈 상세 등

### Frontend (client/)

**`src/App.tsx`**
- 메인 애플리케이션 컴포넌트
- 상태 관리 (검색 결과, 선택된 릴리즈)
- 컴포넌트 조합

**`src/components/SearchBar.tsx`**
- 검색 입력 폼
- 검색 타입 선택 (release/master/artist)
- API 호출 및 에러 처리

**`src/components/SearchResults.tsx`**
- 검색 결과 그리드 표시
- 앨범 커버, 제목, 연도 등 표시
- 클릭하여 상세 정보로 이동

**`src/components/ReleaseDetail.tsx`**
- 릴리즈 상세 정보 표시
- 이미지 갤러리
- 트랙리스트, 장르, 스타일 등

**`src/services/api.ts`**
- Axios 인스턴스 설정
- API 호출 함수들
- 백엔드와 통신

## 기술 스택

### Backend
- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express
- **HTTP Client**: Axios
- **API**: Discogs API

### Frontend
- **Library**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **HTTP Client**: Axios
- **Styling**: CSS (CSS Modules 가능)

## 데이터 흐름

```
User Input (SearchBar)
    ↓
Client API Call (api.ts)
    ↓
Express Server (routes/search.ts)
    ↓
Discogs Service (discogsService.ts)
    ↓
Discogs API
    ↓
Response → Client → UI Display
```

## 개발 워크플로우

1. **환경 설정**: `.env` 파일에 Discogs API 토큰 입력
2. **의존성 설치**: `npm install` (server, client 각각)
3. **개발 서버 실행**:
   - Backend: `cd server && npm run dev` (포트 3000)
   - Frontend: `cd client && npm run dev` (포트 5173)
4. **빌드**: `npm run build` (각 폴더에서)

## API 엔드포인트

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | 서버 헬스체크 |
| GET | `/api/search?q={query}&type={type}&page={page}` | LP 검색 |
| GET | `/api/release/:id` | 릴리즈 상세 정보 |
| GET | `/api/master/:id` | 마스터 릴리즈 정보 |

## 환경 변수

**Server (.env)**
```
DISCOGS_TOKEN=your_token_here
PORT=3000
CLIENT_URL=http://localhost:5173
```

## 향후 확장 가능 사항

- [ ] 사용자 인증 (Discogs OAuth)
- [ ] 컬렉션 관리 기능
- [ ] Wantlist 관리
- [ ] 가격 정보 추가
- [ ] 마켓플레이스 연동
- [ ] 반응형 모바일 최적화
- [ ] 다크 모드
- [ ] 검색 필터 고급화
- [ ] 페이지네이션 개선


