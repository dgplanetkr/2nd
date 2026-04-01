# 📄 BizPlan Wizard

**디지플래닛 방식의 창업 지원사업 사업계획서 AI 작성 도우미**

질문에 답하면 AI가 디지플래닛 PSMT 구조에 맞는 사업계획서 내용을 자동으로 생성합니다.

---

## ✨ 주요 기능

- **11개 섹션 단계별 작성** — 아이템명부터 팀 구성까지 빠짐없이
- **PSMT 구조 자동 적용** — Problem → Solution → Market → Team 논리적 흐름
- **AI 기반 내용 생성** — 디지플래닛 방식의 심사 기준에 맞게 최적화
- **최종 통합 사업계획서** — 전체 섹션을 하나의 완성된 문서로 통합
- **마크다운 다운로드** — 완성된 사업계획서를 바로 다운로드

## 📋 11개 섹션 구성

| 태그 | 섹션 |
|------|------|
| S | 아이템명 (사업화 과제명) |
| P | 개발배경 (문제·니즈 정의) |
| S | 아이템 소개 (솔루션) |
| S | 비즈니스 모델 (수익모델) |
| S | 경쟁사 대비 차별성 |
| S | 사업화 준비정도 |
| S | 달성 성과 |
| M | 시장규모 |
| M | 마케팅 전략 |
| M | 성장 계획 (로드맵) |
| T | 팀 구성 |

---

## 🚀 빠른 시작

### 1. 레포지토리 클론

```bash
git clone https://github.com/YOUR_USERNAME/bizplan-wizard.git
cd bizplan-wizard
```

### 2. 의존성 설치

```bash
npm install
```

### 3. 환경 변수 설정

```bash
cp .env.example .env.local
```

`.env.local` 파일에 Anthropic API 키 입력:

```
ANTHROPIC_API_KEY=sk-ant-...
```

> API 키는 https://console.anthropic.com 에서 발급

### 4. 개발 서버 실행

```bash
npm run dev
```

http://localhost:3000 접속

---

## ☁️ Vercel 배포

1. GitHub에 push
2. vercel.com에서 New Project → GitHub 레포 연결
3. Environment Variables: `ANTHROPIC_API_KEY` 설정
4. Deploy!

---

## 🛠️ 기술 스택

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4 + Typography
- **AI**: Anthropic Claude API (claude-opus-4-5)
- **Language**: TypeScript
- **Deployment**: Vercel

## 📁 프로젝트 구조

```
bizplan-wizard/
├── app/
│   ├── api/
│   │   ├── generate/route.ts
│   │   └── report/route.ts
│   ├── page.tsx
│   ├── layout.tsx
│   └── globals.css
├── components/wizard/
│   ├── Sidebar.tsx
│   ├── SectionForm.tsx
│   ├── ResultPreview.tsx
│   └── FinalReport.tsx
└── lib/
    ├── sections.ts
    └── types.ts
```

## 📝 라이선스

MIT
