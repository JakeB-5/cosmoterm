# 🔭 cosmoterm

> Real-time space & earth data in your terminal

**cosmoterm**은 우주와 지구의 실시간 데이터를 아름다운 터미널 대시보드로 보여주는 CLI 도구입니다.

![Node.js](https://img.shields.io/badge/Node.js-18%2B-green)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

## 주요 기능

- 🔭 **NASA APOD** — 오늘의 천문 사진 (제목, 설명, 링크)
- 🛸 **ISS 추적** — 국제우주정거장 실시간 위치 (위도/경도)
- 🌤 **날씨** — 현재 기온, 습도, 풍속, 체감온도, UV 지수
- 📰 **뉴스** — Hacker News 실시간 Top Stories

## 설치

```bash
# Clone & install
git clone https://github.com/anylabs/cosmoterm.git
cd cosmoterm
npm install

# Build
npm run build

# Global install (optional)
npm link
```

## 사용법

### 전체 대시보드

```bash
cosmoterm
# 또는
npm start
```

### 개별 섹션

```bash
cosmoterm apod          # NASA 오늘의 천문 사진만
cosmoterm iss           # ISS 위치만
cosmoterm weather       # 현재 날씨만
cosmoterm weather Seoul # 특정 도시 날씨
cosmoterm news          # 뉴스만
```

### 옵션

```bash
cosmoterm --location Seoul    # 날씨 위치 지정
cosmoterm --news-count 10     # 뉴스 개수 지정
cosmoterm --no-apod           # APOD 제외
cosmoterm --no-iss            # ISS 제외
cosmoterm --no-weather        # 날씨 제외
cosmoterm --no-news           # 뉴스 제외
```

### 개발 모드

```bash
npm run dev     # tsx로 직접 실행 (빌드 불필요)
```

## 사용된 API

| 데이터 | API | 인증 |
|--------|-----|------|
| NASA APOD | [api.nasa.gov](https://api.nasa.gov/) | DEMO_KEY (무료) |
| ISS 위치 | [open-notify.org](http://open-notify.org/) | 불필요 |
| 날씨 | [wttr.in](https://wttr.in/) | 불필요 |
| 뉴스 | [Hacker News API](https://github.com/HackerNews/API) | 불필요 |

## 기술 스택

- **TypeScript** — 타입 안전한 코드
- **Commander.js** — CLI 인터페이스
- **Chalk** — 터미널 색상
- **Boxen** — 터미널 박스 렌더링
- **Ora** — 로딩 스피너
- **cli-table3** — 테이블 레이아웃

## 프로젝트 구조

```
src/
├── index.ts          # CLI 엔트리포인트 (commander 설정)
├── types.ts          # TypeScript 타입 정의
├── api/
│   ├── index.ts      # API 모듈 re-export
│   ├── nasa.ts       # NASA APOD fetcher
│   ├── iss.ts        # ISS position fetcher
│   ├── weather.ts    # Weather fetcher (wttr.in)
│   └── news.ts       # Hacker News fetcher
└── ui/
    └── renderer.ts   # 터미널 UI 렌더링
```

## 라이선스

MIT © [anylabs](https://github.com/anylabs)
