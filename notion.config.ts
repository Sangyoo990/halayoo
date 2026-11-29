// Notion 결과 보관함 — "team 상유 Office" 페이지와 팀별 데이터베이스
// (ID는 비밀값이 아니에요. 읽고 쓰려면 Notion 연결 권한이 따로 필요합니다.)
// view = 기본 보기 주소. 무료 요금제의 "조회 한도"에 걸리지 않는 보기(view) 방식으로 읽을 때 씁니다.

export const NOTION = {
  /** 상위 페이지: team 상유 Office */
  rootPage: "https://app.notion.com/p/40d01b1dbf7c81b9ba01e1b82903c783",
  databases: {
    /** ✅ 대표 결재함 — 매일 결재 + 정기보고 */
    approvals: { url: "https://app.notion.com/p/7f66a0aa6e3a471bbba613db7357e14a", dataSource: "35029f57-aeb6-41aa-9fa9-e4cbe020508b", view: "https://app.notion.com/p/7f66a0aa6e3a471bbba613db7357e14a?v=1a98bd1e8cbf45429f4cdd16cfe2a3bd" },
    /** 🎯 취업 공고 — 매일 09:00 */
    jobs: { url: "https://app.notion.com/p/3a3c9bb7e7da4b55a046089157b13ede", dataSource: "249d7251-c143-4b56-80a3-67a9c5a7af0c", view: "https://app.notion.com/p/3a3c9bb7e7da4b55a046089157b13ede?v=1516edd8dee3482fa6ccac970a1c0404" },
    /** 📰 일일 소식 — 일반지원팀 */
    news: { url: "https://app.notion.com/p/408fedb992f347b2b87a20e4bc4c30bb", dataSource: "ddc6ba59-8fcb-49fc-b40a-c573c21f56f7", view: "https://app.notion.com/p/408fedb992f347b2b87a20e4bc4c30bb?v=51aa05b72e3d4d53999896ab7c5969b8" },
    /** 🌏 국제동향 — 월 10:00 / 금 17:00 */
    global: { url: "https://app.notion.com/p/f5e5e258fc9048f2af054524e25dd865", dataSource: "dd6d3ed4-3356-40a3-97b3-ae93d781af86", view: "https://app.notion.com/p/f5e5e258fc9048f2af054524e25dd865?v=4b4f81d5064142128b002214b06a1f2e" },
    /** 🎓 취업 자료실 — 유튜브·면접(매일), 합격 자소서·다국적 기업(목) */
    library: { url: "https://app.notion.com/p/25f85db7abb94c349c8be734771228db", dataSource: "265b9019-900a-4403-b746-613bdb840756", view: "https://app.notion.com/p/25f85db7abb94c349c8be734771228db?v=638cc4cea704410985c9dd0be96bbc2b" },
    /** 📋 일일 브리핑 — 오피스 "📤 보고 발행" 버튼 */
    briefing: { url: "https://app.notion.com/p/6b767fd1ad1f4d3cb2c01fbd2b6d946c", dataSource: "af0ee035-61ef-4e24-bfae-976e15fb0b2e" },
    /** 🔬 연구 소모임 — 회의록 · 수 14:00 */
    lab: { url: "https://app.notion.com/p/e6ea457920344d41a05d90c3055e0d4b", dataSource: "0e7f410d-aa5f-484b-9a5d-c90a2df6df44", view: "https://app.notion.com/p/e6ea457920344d41a05d90c3055e0d4b?v=1266a1e7f34743beaaf84e48e682977d" },
    /** 📮 대표 지시함 — 지시창에서 내린 지시. 아침·저녁 업무 때 처리 */
    orders: { url: "https://app.notion.com/p/42301b1dbf7c8193a19fe3ff63b258ec", dataSource: "42301b1d-bf7c-815e-a502-000b77b817da", view: "https://app.notion.com/p/42301b1dbf7c8193a19fe3ff63b258ec?v=42301b1dbf7c819c8bfd000c5b029e9f" },
    /** 📅 대표 일정 — 비서 채팅창에서 말한 일정. 당일 07:51 알림 · 전날 17:27 미리보기 */
    schedule: { url: "https://app.notion.com/p/42301b1dbf7c8130bd22d2e65acff9e6", dataSource: "42301b1d-bf7c-8186-a231-000b79582992", view: "https://app.notion.com/p/42301b1dbf7c8130bd22d2e65acff9e6?v=42301b1dbf7c81e684ef000c11375055" },
    applications: { url: "https://app.notion.com/p/42701b1dbf7c8120a15adde162b2cf56", dataSource: "42701b1d-bf7c-81ad-b404-000b968f508c", view: "https://app.notion.com/p/42701b1dbf7c8120a15adde162b2cf56?v=42701b1dbf7c81d9b6ec000c281ea222" },
  },
} as const;
