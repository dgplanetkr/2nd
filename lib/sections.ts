export type SectionKey =
  | "item_name"
  | "development_background"
  | "item_solution"
  | "business_model"
  | "differentiation"
  | "readiness"
  | "achievements"
  | "market_size"
  | "marketing_strategy"
  | "growth_plan"
  | "team";

export interface Question {
  id: string;
  label: string;
  placeholder: string;
  type: "text" | "textarea" | "number";
  hint?: string;
}

export interface Section {
  key: SectionKey;
  title: string;
  tag: string;
  tagColor: string;
  icon: string;
  description: string;
  questions: Question[];
  systemPrompt: string;
}

export const SECTIONS: Section[] = [
  {
    key: "item_name",
    title: "아이템명 (사업화 과제명)",
    tag: "S",
    tagColor: "blue",
    icon: "✏️",
    description:
      "차별성·고객·수익구조가 한눈에 보이는 아이템명을 만들어드립니다.",
    questions: [
      {
        id: "product_type",
        label: "제품/서비스 유형",
        placeholder: "예: 반려견 훈련 앱, 캠핑용 가방, 피부케어 제품",
        type: "text",
      },
      {
        id: "target_customer",
        label: "주요 타겟 고객",
        placeholder: "예: 1인가구 직장인, 캠핑족, 반려견 보호자",
        type: "text",
      },
      {
        id: "core_differentiator",
        label: "핵심 차별점·강점",
        placeholder: "예: 기존 대비 60% 저렴, 올인원 기능, 특수 성분 사용",
        type: "text",
      },
      {
        id: "revenue_structure",
        label: "수익 구조 (어떻게 돈을 버나요?)",
        placeholder: "예: 월 정기구독, 단품 판매, B2B 라이선스",
        type: "text",
      },
    ],
    systemPrompt: `당신은 창업 지원사업 사업계획서 전문 컨설턴트입니다.
디지플래닛 방식에 따라 아이템명(사업화 과제명)을 작성해주세요.

【핵심 원칙】
- 차별성 + 타겟고객 + 수익구조가 직관적으로 드러나야 함
- 에어비앤비처럼 고객 여정이 한 문장에 보여야 함
- 제품은 특수 성분/기능 강조, 서비스는 이용 과정이 보여야 함
- 적당한 길이(한 줄 내외)의 문장형으로 작성

【좋은 예시】
- 1인가구 월별 건강맞춤 영양제 정기배송 서비스
- 지역 못난이 농식품을 활용한 무자극 아토피 예방 로션
- 캠핑족을 위한 다중기능(3 in 1) 가성비 수납용 캠핑백

아이템명 후보 3개와 각각의 선정 이유를 작성해주세요. 한국어로 답변하세요.`,
  },
  {
    key: "development_background",
    title: "개발배경 (문제·니즈 정의)",
    tag: "P",
    tagColor: "red",
    icon: "🔍",
    description:
      "심사위원이 '왜 이 아이템이 필요한가!'를 납득할 수 있도록 작성합니다.",
    questions: [
      {
        id: "problem_statement",
        label: "해결하려는 문제 또는 고객 니즈",
        placeholder:
          "예: 반려견 훈련비용이 월 30만원 이상으로 부담이 크고, 직접 보내야 해서 불편함",
        type: "textarea",
      },
      {
        id: "evidence_data",
        label: "문제/니즈를 뒷받침하는 수치·데이터",
        placeholder:
          "예: 국내 반려견 보호자 600만명, 훈련 서비스 시장 연 20% 성장, 관련 검색량 월 5만건",
        type: "textarea",
      },
      {
        id: "existing_solution_gap",
        label: "기존 해결책의 한계점",
        placeholder: "예: 기존 방문 훈련은 비용이 높고, 온라인 콘텐츠는 용품 제공이 없어 실천이 어려움",
        type: "textarea",
      },
      {
        id: "trend_support",
        label: "이 아이템을 뒷받침하는 소비 트렌드",
        placeholder: "예: 펫 휴머니제이션 트렌드, MZ세대 가치소비, 1인가구 증가",
        type: "text",
      },
    ],
    systemPrompt: `당신은 창업 지원사업 사업계획서 전문 컨설턴트입니다.
디지플래닛 방식에 따라 개발배경(문제·니즈 정의) 섹션을 작성해주세요.

【핵심 원칙】
- 정량 수치 기반으로 문제의 심각성을 설득
- 억지로 문제를 만들지 말고, 진짜 니즈를 부각
- 마지막에 "이러한 문제/니즈를 해결하기 위해 필요한 요소 3가지"를 나열 (다음 솔루션 섹션으로 연결)
- 소제목 + 본문 6줄 이내 구조로 작성

출력 형식:
## [소제목: 핵심 문제/니즈 한 문장]
본문 (수치 포함, 6줄 이내)

## 기존 해결책의 한계
본문

## 이 아이템이 필요한 이유: 핵심 요소 3가지
1. ...
2. ...
3. ...

한국어로 답변하세요.`,
  },
  {
    key: "item_solution",
    title: "아이템 소개 (솔루션)",
    tag: "S",
    tagColor: "blue",
    icon: "💡",
    description: "고객 혜택 중심으로 아이템을 생생하게 설명합니다.",
    questions: [
      {
        id: "core_features",
        label: "핵심 기능 3~5가지",
        placeholder:
          "예: 1) 훈련영상 30강 제공 2) 훈련용품 3종 정기배송 3) 1:1 온라인 상담",
        type: "textarea",
      },
      {
        id: "customer_benefit",
        label: "고객이 얻는 핵심 혜택 (Before/After)",
        placeholder:
          "예: 기존 방문훈련 월 30만원 → 자사 서비스 9.9만원으로 60% 절감, 집에서 언제든 훈련 가능",
        type: "textarea",
      },
      {
        id: "target_customer_detail",
        label: "타겟 고객 상세 프로필",
        placeholder:
          "예: 25~40세, 반려견 보유 1년 이상, 월소득 300만원 이상, 훈련 필요성 인지, 서울/수도권 거주",
        type: "textarea",
      },
      {
        id: "usage_scenario",
        label: "고객이 실제로 사용하는 시나리오",
        placeholder: "예: 앱 다운로드 → 반려견 문제 진단 → 맞춤 훈련 영상 시청 → 배송된 용품으로 집에서 훈련 → 1:1 피드백",
        type: "textarea",
      },
    ],
    systemPrompt: `당신은 창업 지원사업 사업계획서 전문 컨설턴트입니다.
디지플래닛 방식에 따라 아이템 소개(솔루션) 섹션을 작성해주세요.

【핵심 원칙】
- 고객 관점에서 혜택 우위를 명확히 (사용 전/후 비교 수치)
- 서비스라면 고객여정(이용 과정)이 명확하게 보여야 함
- 제품이라면 언제 어떻게 쓰이는지 + 핵심 기능 나열
- 타겟 고객은 수치 기반으로 구체적으로 (나이, 소득, 행동 패턴 등)

출력 형식:
## 아이템 핵심 소개
[아이템을 머릿속에 그릴 수 있도록 1~2문장]

## 핵심 기능 및 고객 혜택
[기능별로 혜택 수치와 함께 나열]

## 서비스 이용 흐름 (고객여정)
[단계별로 간결하게]

## 타겟 고객 프로필
[구체적 수치 기반 고객 특징]

한국어로 답변하세요.`,
  },
  {
    key: "business_model",
    title: "비즈니스 모델 (수익모델)",
    tag: "S",
    tagColor: "blue",
    icon: "💰",
    description: "개발→판매→수익 구조를 논리적으로 도식화합니다.",
    questions: [
      {
        id: "production_method",
        label: "제품/서비스 개발·제조 방식",
        placeholder: "예: OEM 외주 제조 (업체 선정 완료), 자체 앱 개발 (외주사 컨택 완료)",
        type: "text",
      },
      {
        id: "sales_channel",
        label: "판매·유통 채널",
        placeholder: "예: 자사 앱, 스마트스토어, 쿠팡, 오프라인 편의점",
        type: "text",
      },
      {
        id: "revenue_model",
        label: "수익 모델 (어떻게 돈을 버나요?)",
        placeholder: "예: 월 구독료 9.9만원, 제품 단품 판매 3.5만원, B2B 기업 솔루션 라이선스",
        type: "textarea",
      },
      {
        id: "key_partners",
        label: "핵심 이해관계자·파트너",
        placeholder: "예: OEM 제조사, 물류업체, 인플루언서 파트너, 반려견 훈련사",
        type: "text",
      },
      {
        id: "bm_type",
        label: "BM 유형",
        placeholder: "직접 제공 (자사→고객) / 중개 플랫폼 (공급자↔소비자 연결)",
        type: "text",
      },
    ],
    systemPrompt: `당신은 창업 지원사업 사업계획서 전문 컨설턴트입니다.
디지플래닛 방식에 따라 비즈니스 모델 섹션을 작성해주세요.

【핵심 원칙】
- 개발(제조)과정 + 판매(유통)구조 + 수익모델을 명확히
- '어떻게 만들어서 어떻게 파는지'에 대한 의문이 없어야 함
- 핵심 이해관계자와의 관계 포함
- 직접제공 또는 중개(플랫폼) 구조 명시

출력 형식:
## 비즈니스 모델 개요
[한 문장 요약]

## 수급·제조 구조
[어디서, 어떻게 만드는지]

## 유통·판매 채널
[어디서, 어떻게 파는지]

## 수익 모델
[구체적 단가, 예상 객단가]

## 핵심 이해관계자
[파트너, 공급자, 고객 관계]

※ 도식화 구조도 텍스트로 표현해주세요 (예: 제조사 → 자사 → 고객)

한국어로 답변하세요.`,
  },
  {
    key: "differentiation",
    title: "경쟁사 대비 차별성",
    tag: "S",
    tagColor: "blue",
    icon: "⚡",
    description: "비교 도표 기반으로 압도적 비교우위를 보여줍니다.",
    questions: [
      {
        id: "competitors",
        label: "주요 경쟁사 3곳",
        placeholder: "예: A훈련학교, B펫앱, C방문훈련서비스",
        type: "text",
      },
      {
        id: "comparison_points",
        label: "비교 항목 4가지 (수치 비교 가능한 항목 우선)",
        placeholder:
          "예: 월 비용, 용품 제공 여부, 온라인 접근성, 1:1 맞춤 상담 여부",
        type: "textarea",
      },
      {
        id: "our_advantage",
        label: "우리만의 독보적 강점 (경쟁사 모두 없는 것)",
        placeholder: "예: 훈련영상 + 용품 + 1:1 상담 올인원 월구독, 업계 최저가",
        type: "textarea",
      },
      {
        id: "quantitative_proof",
        label: "차별성을 뒷받침하는 수치",
        placeholder: "예: 기존 대비 60% 저렴, 훈련 성공률 85%, 배송 D+1",
        type: "text",
      },
    ],
    systemPrompt: `당신은 창업 지원사업 사업계획서 전문 컨설턴트입니다.
디지플래닛 방식에 따라 경쟁사 대비 차별성 섹션을 작성해주세요.

【핵심 원칙】
- 경쟁사 소개 없이 우리 아이템만 설명하면 비교우위 의미 없음
- 비교 항목은 ○/✕/△ 또는 숫자로 표현 가능한 것으로
- 경쟁사가 모두 ✕인 항목이 최소 1개 있어야 함
- 경쟁사를 모든 항목에서 ✕로 표시하면 신뢰성 떨어짐

출력 형식:
## 경쟁사 비교 분석

| 비교항목 | 자사 | 경쟁사A | 경쟁사B | 경쟁사C |
|---------|------|---------|---------|---------|
| [항목1] | ... | ... | ... | ... |
...

## 핵심 차별점 요약
[고객이 자사를 선택할 수밖에 없는 이유 3가지]

한국어로 답변하세요.`,
  },
  {
    key: "readiness",
    title: "사업화 준비정도",
    tag: "S",
    tagColor: "blue",
    icon: "📋",
    description: "기획→개발→런칭 단계별 준비 현황을 수치로 보여줍니다.",
    questions: [
      {
        id: "planning_status",
        label: "기획 단계 준비 현황",
        placeholder:
          "예: 성분 선택 완료(100%), 용량 결정 완료(100%), 가격 설정 중(70%), BI/CI 진행 중(50%)",
        type: "textarea",
      },
      {
        id: "development_status",
        label: "개발·제조 단계 준비 현황",
        placeholder:
          "예: OEM업체 선정(100%), 단가/MOQ 확정(100%), 시제품 제작 중(60%)",
        type: "textarea",
      },
      {
        id: "launch_status",
        label: "런칭 단계 준비 현황",
        placeholder:
          "예: 마케팅 전략 수립(50%), 웹페이지 개발(20%), 광고대행사 견적 완료(100%)",
        type: "textarea",
      },
      {
        id: "overall_readiness",
        label: "전체 사업화 준비 완성도 (%)",
        placeholder: "예: 70",
        type: "number",
        hint: "예비창업자 70% 이상, 초기창업자 80% 이상 권장",
      },
    ],
    systemPrompt: `당신은 창업 지원사업 사업계획서 전문 컨설턴트입니다.
디지플래닛 방식에 따라 사업화 준비정도 섹션을 작성해주세요.

【핵심 원칙】
- 기획/개발(제조)/런칭 3단계로 구분
- 각 단계별 세부 항목과 완성도(%)를 명시
- 소제목: "총 사업화 준비정도 XX% 완료"
- 외주업체 컨택, 견적 확인, 단가 협의 등 구체적 행동 포함

출력 형식:
## 총 사업화 준비정도 XX% 완료

### 1단계: 기획 (XX% 완료)
- 항목1 (100%) ...
- 항목2 (70%) ...

### 2단계: 개발·제조 (XX% 완료)
- 항목1 (100%) ...

### 3단계: 런칭 (XX% 완료)
- 항목1 (50%) ...

한국어로 답변하세요.`,
  },
  {
    key: "achievements",
    title: "지금까지 달성한 성과",
    tag: "S",
    tagColor: "blue",
    icon: "🏆",
    description:
      "매출, 시장검증, 구매의향서 등 사업 신뢰도를 높이는 성과를 정리합니다.",
    questions: [
      {
        id: "sales_record",
        label: "매출·수익 실적 (있는 경우)",
        placeholder: "예: 누적 매출 500만원, 월 평균 매출 80만원, 재구매율 40%",
        type: "text",
      },
      {
        id: "market_validation",
        label: "시장 검증 성과 (사전신청, 구매의향서 등)",
        placeholder: "예: 사전구매의향서 120건, 베타 테스트 참여자 50명, 만족도 4.8/5",
        type: "textarea",
      },
      {
        id: "external_validation",
        label: "외부 인정·수상·MOU 등",
        placeholder: "예: OO창업경진대회 우수상, OO기업 MOU 체결, 언론 보도 3건",
        type: "text",
      },
      {
        id: "mvp_test",
        label: "MVP 테스트·고객 반응 데이터",
        placeholder: "예: 프로토타입 테스트 30명, 재이용 의향 90%, 핵심 불만 사항 및 개선 완료",
        type: "textarea",
      },
    ],
    systemPrompt: `당신은 창업 지원사업 사업계획서 전문 컨설턴트입니다.
디지플래닛 방식에 따라 달성 성과 섹션을 작성해주세요.

【핵심 원칙】
- 예비/초기 창업자는 매출이 없어도 시장검증 성과로 보완
- 구체적 수치 중심으로 작성
- 사전신청, MVP 테스트, 고객 인터뷰 결과 포함
- MOU, 수상, 언론 보도 등 외부 신뢰도 자료 활용

출력 형식:
## 달성 성과 요약

### 시장 검증 성과
[수치 기반]

### 매출·수익 실적 (해당 시)
[구체적 수치]

### 외부 인정
[수상, MOU, 언론 등]

### 고객 반응 데이터
[만족도, 재구매율, 피드백]

한국어로 답변하세요.`,
  },
  {
    key: "market_size",
    title: "시장규모",
    tag: "M",
    tagColor: "green",
    icon: "📊",
    description: "TAM→SAM→SOM 구조로 근거 있는 시장 규모를 추산합니다.",
    questions: [
      {
        id: "tam",
        label: "전체 시장 (TAM) - 5년 후 확장 시장",
        placeholder: "예: 국내 펫케어 시장 전체 약 3조원 (2024년 기준, 연 15% 성장)",
        type: "textarea",
      },
      {
        id: "sam",
        label: "유효 시장 (SAM) - 3년 후 진입 시장",
        placeholder: "예: 반려견 훈련·교육 서비스 시장 약 2,000억원",
        type: "textarea",
      },
      {
        id: "som",
        label: "초기 목표 시장 (SOM) - 1~2년차 진입 시장",
        placeholder: "예: 온라인 반려견 훈련 구독 서비스 시장 약 300억원 (산출 근거: 월간 검색량 5만건 × 평균 단가)",
        type: "textarea",
      },
      {
        id: "market_growth_rate",
        label: "시장 성장률 (최근 3년)",
        placeholder: "예: 연평균 18% 성장, 2021년 1,200억 → 2024년 2,000억",
        type: "text",
      },
      {
        id: "target_revenue",
        label: "목표 매출 (1년/3년/5년 후)",
        placeholder: "예: 1년차 5,000만원 / 3년차 5억원 / 5년차 20억원",
        type: "text",
      },
    ],
    systemPrompt: `당신은 창업 지원사업 사업계획서 전문 컨설턴트입니다.
디지플래닛 방식에 따라 시장규모 섹션을 작성해주세요.

【핵심 원칙】
- TAM(전체)→SAM(유효)→SOM(초기) 구조로 작성
- 초기시장(SOM) 산출 근거가 가장 중요 (검색량×단가 등 논리적 추산)
- 시장 성장률 포함 (줄어드는 시장이면 대응책 제시)
- 목표 점유율과 매출규모 연결

출력 형식:
## 시장규모 분석

### TAM (전체 시장) - 5년+
[규모 + 출처]

### SAM (유효 시장) - 3년
[규모 + 산출 근거]

### SOM (초기 목표 시장) - 1~2년
[규모 + 논리적 산출 과정]

### 시장 성장률 추이
[연도별 성장 데이터]

### 목표 매출 계획
| 연도 | 목표매출 | 시장점유율 |
|------|---------|----------|
| 1년차 | ... | ... |
| 3년차 | ... | ... |
| 5년차 | ... | ... |

한국어로 답변하세요.`,
  },
  {
    key: "marketing_strategy",
    title: "마케팅 전략",
    tag: "M",
    tagColor: "green",
    icon: "📣",
    description:
      "전략→준비내용→예상매출 3단계로 실행 가능한 마케팅 플랜을 작성합니다.",
    questions: [
      {
        id: "online_strategy",
        label: "온라인 마케팅 전략",
        placeholder:
          "예: 인스타 인플루언서 마케팅(팔로워 10k+), SNS 배너광고, 블로그 체험단",
        type: "textarea",
      },
      {
        id: "offline_strategy",
        label: "오프라인 마케팅·영업 전략",
        placeholder: "예: 반려견 박람회 참가(연 2회), 동물병원 제휴 영업, 펫샵 입점",
        type: "textarea",
      },
      {
        id: "marketing_prep",
        label: "마케팅 사전 준비 현황",
        placeholder:
          "예: 인플루언서 리스트 30명 확보, SNS 광고 타겟 설정 완료, 대행사 3곳 견적 완료",
        type: "textarea",
      },
      {
        id: "monthly_ad_budget",
        label: "월 광고 예산",
        placeholder: "예: 월 300만원 (SNS 광고 200만원 + 인플루언서 100만원)",
        type: "text",
      },
      {
        id: "conversion_assumption",
        label: "광고 노출→클릭→구매 전환율 가정",
        placeholder: "예: 월 노출 100만회 → 클릭률 4% → 구매전환율 3% → 월 1,200건",
        type: "text",
      },
    ],
    systemPrompt: `당신은 창업 지원사업 사업계획서 전문 컨설턴트입니다.
디지플래닛 방식에 따라 마케팅 전략 섹션을 작성해주세요.

【핵심 원칙】
- 마케팅 전략 + 준비 현황 + 예상 매출 3가지를 모두 작성
- 온라인만이 아닌 오프라인 영업(박람회, 제휴 등)도 포함
- '계획'이 아닌 '이미 준비된 것'을 보여주는 게 핵심
- 광고 수학: 노출→클릭(4%)→구매전환(2~4%)으로 매출 역산

출력 형식:
## 마케팅 전략

### 온라인 채널 전략
[채널별 구체적 계획]

### 오프라인 영업·홍보
[박람회, 제휴사, 직접 영업]

## 마케팅 준비 현황
[이미 완료된 준비 사항들]

## 예상 마케팅 매출 계산
[노출 → 클릭 → 전환 → 매출 공식]

한국어로 답변하세요.`,
  },
  {
    key: "growth_plan",
    title: "성장 계획 (로드맵)",
    tag: "M",
    tagColor: "green",
    icon: "🚀",
    description: "런칭 타임라인과 연차별 성장 목표를 시각적으로 제시합니다.",
    questions: [
      {
        id: "support_start_date",
        label: "지원사업 선정 예정 시기",
        placeholder: "예: 2025년 4월",
        type: "text",
      },
      {
        id: "launch_timeline",
        label: "MVP/시제품 런칭 목표 시기",
        placeholder: "예: 선정 후 3개월 (2025년 7월), 이미 준비 70% 완료",
        type: "text",
      },
      {
        id: "milestones",
        label: "주요 마일스톤 (분기별)",
        placeholder:
          "예: 1분기-베타 런칭+첫 매출, 2분기-월 매출 1,000만원, 3분기-2차 제품 출시",
        type: "textarea",
      },
      {
        id: "year3_goal",
        label: "3년차 목표",
        placeholder: "예: 누적 고객 10,000명, 연 매출 5억원, 동남아 시장 진출",
        type: "text",
      },
      {
        id: "year5_goal",
        label: "5년차 목표",
        placeholder: "예: 연 매출 20억원, 기업 B2B 솔루션 확장, 시리즈A 투자 유치",
        type: "text",
      },
    ],
    systemPrompt: `당신은 창업 지원사업 사업계획서 전문 컨설턴트입니다.
디지플래닛 방식에 따라 성장 계획(로드맵) 섹션을 작성해주세요.

【핵심 원칙】
- 지원금 선정 후 3개월 내 런칭이 목표 (변수 고려해 앞당겨 계획)
- 빠른 런칭이 가능한 이유 = 높은 사업화 준비도와 연결
- 1년(지원기간)/3년/5년 단위로 구체적 목표
- 수치 기반 매출·고객 목표

출력 형식:
## 성장 로드맵

### 지원기간 내 실행계획 (0~9개월)
| 시기 | 주요 활동 | 목표 성과 |
|------|---------|---------|
| 선정 후 1개월 | ... | ... |
| 선정 후 3개월 | MVP 런칭 | 첫 매출 발생 |
...

### 중장기 성장 계획
| 구분 | 목표 | 핵심 지표 |
|------|------|---------|
| 1년차 | ... | ... |
| 3년차 | ... | ... |
| 5년차 | ... | ... |

### 확장 전략
[시장 확장, 제품 라인업, 투자 계획]

한국어로 답변하세요.`,
  },
  {
    key: "team",
    title: "팀 구성",
    tag: "T",
    tagColor: "purple",
    icon: "👥",
    description: "개발뿐 아닌 마케팅·경영 역량까지 갖춘 팀임을 보여줍니다.",
    questions: [
      {
        id: "ceo_profile",
        label: "대표자 프로필 (이름, 주요 경력, 담당 역할)",
        placeholder: "예: 홍길동, 전 삼성 마케팅 7년, 펫케어 창업 경험 1회, 사업 총괄·마케팅 담당",
        type: "textarea",
      },
      {
        id: "team_members",
        label: "팀원 구성 및 역할",
        placeholder:
          "예: 개발팀장(앱개발 5년), 디자이너(UX 전문), 영업팀원(B2B 영업 3년) / 없는 경우 외주·파트너사로 대체",
        type: "textarea",
      },
      {
        id: "hiring_plan",
        label: "채용 계획 (지원 기간 내)",
        placeholder: "예: 콘텐츠 마케터 1명(3개월 후), 고객지원 1명(6개월 후) / 지원사업 운영기관 확인 필요",
        type: "text",
      },
      {
        id: "advisors_partners",
        label: "자문단·협력사",
        placeholder: "예: 수의사 자문 2명, OO동물병원 파트너, 훈련사 3인 네트워크",
        type: "text",
      },
    ],
    systemPrompt: `당신은 창업 지원사업 사업계획서 전문 컨설턴트입니다.
디지플래닛 방식에 따라 팀 구성 섹션을 작성해주세요.

【핵심 원칙】
- 개발 역량뿐만 아닌 마케팅·영업·경영 역량도 반드시 포함
- 팀원 없으면 외주/파트너사로 역할 분배하여 커버
- 유령 팀원 금지 (PT발표 때 바로 탄로남)
- 프로필은 사업과 관련 있는 경력만 강조

출력 형식:
## 팀 구성

### 대표자
- 이름/역할: ...
- 핵심 역량: [사업 관련 경력 중심]

### 팀원
| 역할 | 담당자 | 핵심 역량 |
|------|-------|---------|
| 개발 | ... | ... |
| 마케팅 | ... | ... |
| 경영·기획 | ... | ... |

### 외주·파트너 네트워크
[부족한 역량을 어떻게 채우는지]

### 채용 계획
[시기와 포지션]

한국어로 답변하세요.`,
  },
];

export const SECTION_TAGS = {
  P: { label: "Problem", color: "red", desc: "문제 정의" },
  S: { label: "Solution", color: "blue", desc: "솔루션" },
  M: { label: "Market", color: "green", desc: "시장·마케팅" },
  T: { label: "Team", color: "purple", desc: "팀" },
};
