import {
  LevelInfo,
  PlannerTypeId,
  PlannerTypeProfile,
  QuestItem,
  QuizQuestion,
  RoomSlotId,
  ShopItem,
} from '../types/planner';

export const PLATFORM_DATA = {
  sources: [
    '문화체육관광부·한국문화관광연구원, 「국민문화예술활동조사」',
    '한국콘텐츠진흥원(KOCCA), 「콘텐츠산업통계」',
    '지역문화재단·공연기획사·로컬기업 신입/인턴 채용 공고 역량 패턴 분석',
  ],
  introStats: [
    { label: '현장 운영·커뮤니케이션 요구 비중', value: 86, unit: '%' },
    { label: '기획서·예산/정산 실무 요구 비중', value: 78, unit: '%' },
    { label: 'SNS·디지털 콘텐츠 활용 요구 비중', value: 72, unit: '%' },
    { label: '로컬/데이터 기반 문제해결 우대 비중', value: 64, unit: '%' },
  ],
  tracks: {
    festival: {
      name: '공연·페스티벌형',
      keywords: ['큐시트 작성', '타임테이블', '동선·안전관리', '아티스트 소통', '돌발상황 대응'],
      tools: ['Excel', 'Notion', '현장 무전기/체크리스트'],
    },
    local: {
      name: '로컬·공간기획형',
      keywords: ['지역 자원 리서치', '공간 콘셉트', '팝업·전시 운영', '이해관계자 협업', '결과보고서'],
      tools: ['PowerPoint', '현장 답사 기록', '지도/공간 툴'],
    },
    digital: {
      name: '디지털·콘텐츠형',
      keywords: ['스토리텔링', '숏폼/SNS 기획', 'UI/UX 프로토타이핑', '데이터 분석', 'AI 워크플로우'],
      tools: ['Figma', 'Adobe', 'HTML/Vercel', 'Google Analytics'],
    },
    archive: {
      name: '아카이빙·커뮤니티형',
      keywords: ['인터뷰·기록화', '콘텐츠 에디팅', '굿즈/브랜딩', '커뮤니티 운영', '정산·회고'],
      tools: ['Notion', 'Illustrator', 'Instagram/Blog'],
    },
  },
} as const;

export const LEVELS: LevelInfo[] = [
  {
    level: 1,
    title: '관찰자',
    minXp: 0,
    nextXp: 100,
    badgeText: 'Lv.1 관찰자',
  },
  {
    level: 2,
    title: '메모러',
    minXp: 100,
    nextXp: 250,
    badgeText: 'Lv.2 메모러',
  },
  {
    level: 3,
    title: '초보 기획자',
    minXp: 250,
    nextXp: 450,
    badgeText: 'Lv.3 초보 기획자',
  },
  {
    level: 4,
    title: '프로 기획자',
    minXp: 450,
    nextXp: null,
    badgeText: 'Lv.4 프로 기획자',
  },
];

export function getLevelInfo(xp: number): LevelInfo {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (xp >= LEVELS[i].minXp) {
      return LEVELS[i];
    }
  }
  return LEVELS[0];
}

export const PLANNER_PROFILES: Record<PlannerTypeId, PlannerTypeProfile> = {
  festival: {
    id: 'festival',
    name: PLATFORM_DATA.tracks.festival.name,
    shortName: '공연·페스티벌',
    tagline: '무대의 호흡과 현장의 에너지를 설계하는 디렉터',
    summaryLines: [
      '관객과 아티스트가 한 공간에서 같은 박자를 느끼는 생생한 라이브 순간에 가장 크게 몰입합니다.',
      '타임테이블 구성, 동선 흐름, 현장 안전과 돌발상황을 침착하게 조율하는 감각이 돋보입니다.',
      '작은 어쿠스틱 라이브나 동네 미니 페스티벌부터 직접 큐시트를 짜며 시작해 보세요.',
    ],
    keywords: [...PLATFORM_DATA.tracks.festival.keywords],
    tools: [...PLATFORM_DATA.tracks.festival.tools],
    recommendedStarterItemId: 'cuesheet_board',
    firstProjectIdea: '좋아하는 인디 뮤지션 2팀과 함께하는 90분 소규모 살롱 라이브 큐시트 짜보기',
    roomTheme: {
      wallTop: '#E7F4FF',
      wallBottom: '#D6ECFF',
      trimColor: '#4DABF7',
      floorTop: '#F3DFC1',
      floorBottom: '#E7CCA5',
      rugColor: '#CFE8FF',
      rugBorder: '#4DABF7',
      accentHex: '#4DABF7',
      windowSkyTop: '#7CC6FE',
      windowSkyBottom: '#BCE3FF',
      themeLabel: '청량한 스카이 스테이지 룸',
    },
  },
  local: {
    id: 'local',
    name: PLATFORM_DATA.tracks.local.name,
    shortName: '로컬·공간기획',
    tagline: '동네의 결을 읽고 공간에 새로운 이야기를 입히는 큐레이터',
    summaryLines: [
      '오래된 상점, 골목길, 유휴 공간이 가진 고유한 분위기와 지역 자원을 발견하는 눈이 밝습니다.',
      '팝업 스토어, 동네 산책 프로그램, 작은 전시처럼 발길이 머무는 오프라인 경험을 잘 만듭니다.',
      '자주 가는 동네의 공간 한 곳을 골라 콘셉트 무드보드와 방문객 동선을 그려보며 시작해 보세요.',
    ],
    keywords: [...PLATFORM_DATA.tracks.local.keywords],
    tools: [...PLATFORM_DATA.tracks.local.tools],
    recommendedStarterItemId: 'local_map',
    firstProjectIdea: '우리 동네 오래된 책방이나 카페를 배경으로 한 주말 2일 미니 팝업 기획하기',
    roomTheme: {
      wallTop: '#E9F8EB',
      wallBottom: '#D8F1DC',
      trimColor: '#6BCB77',
      floorTop: '#F3E1C4',
      floorBottom: '#E6CEAA',
      rugColor: '#D5F2D9',
      rugBorder: '#6BCB77',
      accentHex: '#6BCB77',
      windowSkyTop: '#7FD89A',
      windowSkyBottom: '#C9F2D4',
      themeLabel: '싱그러운 리프 아틀리에 룸',
    },
  },
  digital: {
    id: 'digital',
    name: PLATFORM_DATA.tracks.digital.name,
    shortName: '디지털·콘텐츠',
    tagline: '인문학적 이야기에 웹·SNS·데이터를 결합하는 스토리텔러',
    summaryLines: [
      '메시지를 어떤 매체와 포맷으로 전달해야 가장 선명하게 닿을지 빠르게 구조화합니다.',
      '웹 테스트, 인터랙티브 페이지, 숏폼 시리즈 등 온라인 확산 구조를 설계하는 데 강합니다.',
      '관심 있는 주제를 한 장의 프로토타입이나 간단한 웹 기획안으로 구현하며 시작해 보세요.',
    ],
    keywords: [...PLATFORM_DATA.tracks.digital.keywords],
    tools: [...PLATFORM_DATA.tracks.digital.tools],
    recommendedStarterItemId: 'design_toolbox',
    firstProjectIdea: '내가 좋아하는 문화 주제를 5컷 인터랙티브 카드 또는 웹 테스트 구조로 설계하기',
    roomTheme: {
      wallTop: '#E5F7FA',
      wallBottom: '#D2F0F5',
      trimColor: '#4DABF7',
      floorTop: '#F4E5CA',
      floorBottom: '#E8D2AE',
      rugColor: '#D1F0F6',
      rugBorder: '#4DABF7',
      accentHex: '#4DABF7',
      windowSkyTop: '#74C9F5',
      windowSkyBottom: '#BDE9FA',
      themeLabel: '산뜻한 민트 브리즈 랩',
    },
  },
  archive: {
    id: 'archive',
    name: PLATFORM_DATA.tracks.archive.name,
    shortName: '아카이빙·커뮤니티',
    tagline: '사람과 기록을 잇고 다정한 도감과 굿즈로 남기는 에디터',
    summaryLines: [
      '스쳐 지나가기 쉬운 대화와 취향을 모으고, 분류하고, 누구나 꺼내 볼 수 있게 기록하는 힘이 있습니다.',
      '독립출판물, 취향 모임, 굿즈 제작, 인터뷰 도감처럼 느슨하지만 오래 가는 연결을 만듭니다.',
      '작은 주제의 인터뷰 질문지 5개와 소책자(Zine) 목차를 적어보며 첫 프로젝트를 열어보세요.',
    ],
    keywords: [...PLATFORM_DATA.tracks.archive.keywords],
    tools: [...PLATFORM_DATA.tracks.archive.tools],
    recommendedStarterItemId: 'notion_archive',
    firstProjectIdea: '지인 3명의 책상 위 물건과 이야기를 모아 8페이지 미니 도감 기획하기',
    roomTheme: {
      wallTop: '#FFF7DF',
      wallBottom: '#FBEEC9',
      trimColor: '#F4C430',
      floorTop: '#F1DEC0',
      floorBottom: '#E2CAA3',
      rugColor: '#FFF1B8',
      rugBorder: '#E6B830',
      accentHex: '#6BCB77',
      windowSkyTop: '#8BD3FF',
      windowSkyBottom: '#D4EEFF',
      themeLabel: '따뜻한 버터 크림 서재',
    },
  },
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    stepLabel: '01 / 05',
    prompt: '가장 오래 기억에 남았던 문화 경험은 어떤 순간이었나요?',
    options: [
      {
        id: 'q1_a',
        label: '조명이 꺼지고 첫 음이 울리며 관객 모두가 숨을 죽이던 순간',
        description: '라이브 현장 특유의 압도적인 몰입감과 에너지',
        scores: { festival: 3, local: 1, digital: 0, archive: 0 },
      },
      {
        id: 'q1_b',
        label: '우연히 들어간 골목 끝 전시 공간에서 낯선 동네의 매력을 발견한 순간',
        description: '장소의 공기와 동선이 만들어내는 입체적 경험',
        scores: { festival: 0, local: 3, digital: 0, archive: 1 },
      },
      {
        id: 'q1_c',
        label: '스크롤을 내리며 참여하던 웹 전시나 SNS 챌린지에 밤새 빠져들던 순간',
        description: '이야기와 인터랙션이 정교하게 맞물린 온라인 경험',
        scores: { festival: 0, local: 0, digital: 3, archive: 1 },
      },
      {
        id: 'q1_d',
        label: '비슷한 취향의 사람들과 둘러앉아 각자의 이야기를 기록집으로 묶던 순간',
        description: '서로의 이야기가 모여 하나의 기록으로 남는 연결감',
        scores: { festival: 1, local: 0, digital: 0, archive: 3 },
      },
    ],
  },
  {
    id: 'q2',
    stepLabel: '02 / 05',
    prompt: '새로운 프로젝트를 시작할 때, 머릿속에 가장 먼저 떠오르는 것은?',
    options: [
      {
        id: 'q2_a',
        label: '어떤 라인업과 타임테이블로 분위기를 고조시킬까?',
        description: '기승전결이 살아있는 무대와 현장 흐름',
        scores: { festival: 3, local: 0, digital: 1, archive: 0 },
      },
      {
        id: 'q2_b',
        label: '이 콘셉트와 가장 잘 어울리는 동네와 공간은 어디일까?',
        description: '공간의 채광, 소리, 주변 상권과의 어우러짐',
        scores: { festival: 0, local: 3, digital: 0, archive: 1 },
      },
      {
        id: 'q2_c',
        label: '사람들이 먼저 클릭하고 공유하게 만드는 스토리와 포맷은 뭘까?',
        description: '시선을 끄는 콘텐츠 구조와 확산 경로',
        scores: { festival: 0, local: 1, digital: 3, archive: 0 },
      },
      {
        id: 'q2_d',
        label: '행사가 끝난 뒤 사람들의 손에 남을 기록물과 모임의 여운은?',
        description: '지속 가능한 커뮤니티와 아카이브 굿즈',
        scores: { festival: 0, local: 1, digital: 0, archive: 3 },
      },
    ],
  },
  {
    id: 'q3',
    stepLabel: '03 / 05',
    prompt: '팀 프로젝트에서 자연스럽게 맡게 되는 나의 포지션은?',
    options: [
      {
        id: 'q3_a',
        label: '당일 현장 타임키퍼 & 돌발상황 해결사',
        description: '리허설을 챙기고 현장의 템포를 매끄럽게 조율한다',
        scores: { festival: 3, local: 1, digital: 0, archive: 0 },
      },
      {
        id: 'q3_b',
        label: '답사 탐험가 & 공간 무드 세팅 담당',
        description: '발품을 팔아 장소를 찾고 포토존·안내 사인을 꾸민다',
        scores: { festival: 1, local: 3, digital: 0, archive: 0 },
      },
      {
        id: 'q3_c',
        label: '홍보 콘텐츠 제작자 & 데이터 체크 담당',
        description: '숏폼·웹 시안을 만들고 반응 데이터를 살핀다',
        scores: { festival: 0, local: 0, digital: 3, archive: 1 },
      },
      {
        id: 'q3_d',
        label: '회의록 아키비스트 & 참여자 케어 담당',
        description: '대화 내용을 정리하고 참여자 후기와 회고를 모은다',
        scores: { festival: 0, local: 0, digital: 1, archive: 3 },
      },
    ],
  },
  {
    id: 'q4',
    stepLabel: '04 / 05',
    prompt: '100만 원의 첫 미니 프로젝트 예산이 생긴다면 어디에 가장 쓰고 싶나요?',
    options: [
      {
        id: 'q4_a',
        label: '아티스트 개런티와 깔끔한 음향·조명 세팅',
        description: '무대의 완성도가 곧 관객의 감동이라고 믿는다',
        scores: { festival: 3, local: 0, digital: 0, archive: 0 },
      },
      {
        id: 'q4_b',
        label: '분위기 있는 로컬 공간 대관과 감각적인 패브릭·식물 연출',
        description: '머무는 것만으로 기억에 남는 공간을 만든다',
        scores: { festival: 0, local: 3, digital: 0, archive: 1 },
      },
      {
        id: 'q4_c',
        label: '인터랙티브 웹페이지 제작과 타겟 홍보 콘텐츠',
        description: '더 많은 사람에게 닿는 디지털 접점을 만든다',
        scores: { festival: 0, local: 0, digital: 3, archive: 1 },
      },
      {
        id: 'q4_d',
        label: '참여자 인터뷰를 담은 소책자 인쇄와 기념 굿즈 제작',
        description: '시간이 지나도 꺼내 볼 수 있는 물성을 남긴다',
        scores: { festival: 0, local: 1, digital: 0, archive: 3 },
      },
    ],
  },
  {
    id: 'q5',
    stepLabel: '05 / 05',
    prompt: '문화기획자로서 꼭 한 번 들어보고 싶은 관객의 후기는?',
    options: [
      {
        id: 'q5_a',
        label: '“오늘 현장의 열기와 호흡은 평생 못 잊을 것 같아요.”',
        description: '살아있는 시간의 밀도를 함께 만든 보람',
        scores: { festival: 3, local: 1, digital: 0, archive: 0 },
      },
      {
        id: 'q5_b',
        label: '“늘 지나다니던 동네가 오늘따라 전혀 새롭게 보였어요.”',
        description: '일상의 공간에 새로운 시선을 열어준 보람',
        scores: { festival: 0, local: 3, digital: 0, archive: 1 },
      },
      {
        id: 'q5_c',
        label: '“친구한테 바로 링크 공유했어요, 기획 아이디어가 정말 신선해요!”',
        description: '재미와 메시지가 빠르게 확산된 보람',
        scores: { festival: 0, local: 0, digital: 3, archive: 1 },
      },
      {
        id: 'q5_d',
        label: '“여기서 만난 사람들과 지금도 계속 연락하며 기록을 이어가고 있어요.”',
        description: '느슨하지만 단단한 커뮤니티의 씨앗을 심은 보람',
        scores: { festival: 0, local: 1, digital: 0, archive: 3 },
      },
    ],
  },
];

export const QUESTS: QuestItem[] = [
  {
    id: 'common_manifesto',
    title: '한 줄 기획 선언문 작성하기',
    category: '공통',
    kind: 'manifesto',
    description:
      '내가 기획자로서 만들고 싶은 경험이나 태도를 한 문장으로 적어보세요. 작성한 선언문은 내 기획의 방 상단에 걸립니다.',
    promptPlaceholder: '예) 낯선 사람끼리도 한 곡의 노래로 자연스레 이어지는 다정한 현장을 기획한다.',
    xpReward: 70,
    coinReward: 60,
    tip: '누구를 위해 어떤 순간을 만들고 싶은지 짧게 적을수록 나만의 기획 기준이 선명해집니다.',
  },
  {
    id: 'common_crisis_quiz',
    title: '현장 돌발상황 퀴즈 풀기',
    category: '공통',
    kind: 'scenario',
    description:
      '문화기획 실무에서 가장 중요한 능력 중 하나는 돌발상황 대응입니다. 아래 상황에서 가장 적절한 대처를 골라보세요.',
    scenarioQuestion:
      '야외 소규모 행사 시작 20분 전, 갑작스러운 비로 관객 대기 공간이 젖기 시작했고 안내 배너 한 개가 넘어졌습니다. 가장 우선적인 행동은?',
    scenarioChoices: [
      {
        id: 'c_a',
        label: '혼자 당황해서 행사 전체를 즉시 취소 공지한다.',
        isCorrect: false,
        feedback: '사전 대안(우천 플랜 B)을 확인하기 전에 성급히 취소하면 현장 혼란이 커집니다.',
      },
      {
        id: 'c_b',
        label: '관객 안전·우천 동선(실내/천막)을 먼저 확보하고 스태프와 역할을 나눈 뒤 안내한다.',
        isCorrect: true,
        feedback: '정확합니다! 현장에서는 안전 확보 → 스태프 공유 → 관객 안내 순서로 움직이는 것이 원칙입니다.',
      },
      {
        id: 'c_c',
        label: '일단 넘어간 배너 사진만 예쁘게 다시 찍어 SNS에 올린다.',
        isCorrect: false,
        feedback: '홍보 기록보다 현장 관객의 안전과 동선 정리가 최우선입니다.',
      },
    ],
    xpReward: 80,
    coinReward: 70,
    tip: '모든 오프라인 기획서에는 우천·장비 오류·지연에 대비한 플랜 B 체크리스트가 필수입니다.',
  },

  // 공연·페스티벌형 맞춤 퀘스트 3개
  {
    id: 'festival_q1',
    title: '60분 오프닝 큐시트 3단계 짜기',
    category: 'festival',
    kind: 'memo',
    description:
      '관객 입장부터 오프닝 멘트, 첫 무대 시작까지 시간대별 조명·음향·진행 흐름을 간단히 적어보세요.',
    promptPlaceholder: '예) 18:30 입장 BGM(어쿠스틱) → 19:00 암전 및 웰컴 멘트 → 19:05 첫 팀 라이브 시작',
    xpReward: 60,
    coinReward: 50,
    tip: '공연 시작 전 10분의 BGM과 조도가 관객이 무대에 몰입할 준비 시간을 만들어 줍니다.',
  },
  {
    id: 'festival_q2',
    title: '관객 동선 & 안전 체크포인트 2가지 적기',
    category: 'festival',
    kind: 'memo',
    description:
      '티켓 확인, 대기 줄, 비상구 안내 등 현장 스태프 무전기로 공유할 핵심 체크포인트를 정리해 보세요.',
    promptPlaceholder: '예) 입구 병목 방지를 위해 사전 예매/현장 줄 분리, 비상구 유도등 점등 사전 확인',
    xpReward: 60,
    coinReward: 55,
    tip: '입장과 퇴장 동선이 겹치지 않게 설계하는 것만으로도 현장 사고의 절반 이상을 예방합니다.',
  },
  {
    id: 'festival_q3',
    title: '아티스트 리허설 안내 메시지 초안 쓰기',
    category: 'festival',
    kind: 'memo',
    description:
      '공연 전날 출연진에게 도착 시간, 사운드 체크 순서, 대기실 위치를 알리는 깔끔한 안내 문구를 써보세요.',
    promptPlaceholder: '예) 안녕하세요! 내일 16:00 사운드 체크 예정이며, 주차 지원 및 2층 대기실 안내드립니다.',
    xpReward: 65,
    coinReward: 55,
    tip: '아티스트 소통 메시지는 일시·장소·현장 담당자 연락처 3가지를 맨 위에 배치하면 좋습니다.',
  },

  // 로컬·공간기획형 맞춤 퀘스트 3개
  {
    id: 'local_q1',
    title: '동네 공간 답사 포인트 2가지 기록하기',
    category: 'local',
    kind: 'memo',
    description:
      '관심 있는 동네 카페, 골목, 유휴 공간을 떠올리며 채광·유동인구·주변 상권 특징을 메모해 보세요.',
    promptPlaceholder: '예) 오후 4시 통창으로 햇빛이 깊게 들어오며, 인근 독립서점과 걸어서 3분 거리',
    xpReward: 60,
    coinReward: 50,
    tip: '답사는 실제 행사를 열 요일과 같은 시간대에 가봐야 소음과 빛의 각도를 정확히 읽을 수 있습니다.',
  },
  {
    id: 'local_q2',
    title: '팝업·전시 공간 조닝(Zoning) 구상하기',
    category: 'local',
    kind: 'memo',
    description:
      '한 공간을 ‘웰컴 존 - 메인 경험 존 - 굿즈/메모 존’ 3구역으로 나누어 어떻게 배치할지 적어보세요.',
    promptPlaceholder: '예) 입구엔 기획 의도 포스터, 중앙엔 지역 사진 전시, 안쪽 창가엔 방명록 테이블 배치',
    xpReward: 60,
    coinReward: 55,
    tip: '작은 공간일수록 동선을 일방통행으로 유도하면 체류 시간이 길어지고 혼잡도가 줄어듭니다.',
  },
  {
    id: 'local_q3',
    title: '지역 상점·창작자 협업 제안 한 줄 적기',
    category: 'local',
    kind: 'memo',
    description:
      '동네 사장님이나 로컬 크리에이터에게 함께 프로젝트를 해보자고 건넬 첫 제안 문장을 작성해 보세요.',
    promptPlaceholder: '예) 주말 이틀간 골목 방문객이 매장 메뉴와 전시를 함께 즐길 수 있는 스탬프 투어를 제안드립니다.',
    xpReward: 65,
    coinReward: 55,
    tip: '협업 제안은 “우리 행사에 도움 주세요”보다 상대 공간에도 어떤 긍정적 유입이 있는지 먼저 짚어야 합니다.',
  },

  // 디지털·콘텐츠형 맞춤 퀘스트 3개
  {
    id: 'digital_q1',
    title: '클릭을 부르는 콘텐츠 제목 2종 비교하기',
    category: 'digital',
    kind: 'memo',
    description:
      '같은 문화 프로젝트를 소개하는 호기심형(릴스/SNS용) 제목과 정보형(검색/안내용) 제목을 써보세요.',
    promptPlaceholder: '예) 호기심형: 퇴근 후 스마트폰을 끄면 열리는 비밀의 방 / 정보형: 직장인 수요일 밤 무소음 드로잉 클럽',
    xpReward: 60,
    coinReward: 50,
    tip: '유입 채널에 따라 제목의 결을 다르게 테스트하면 클릭률(CTR) 차이를 바로 확인할 수 있습니다.',
  },
  {
    id: 'digital_q2',
    title: '3화면 인터랙티브 웹 흐름 스케치하기',
    category: 'digital',
    kind: 'memo',
    description:
      '관객이 모바일로 참여할 수 있는 ‘인트로 - 선택/참여 - 결과 공유’ 3단계 화면 구성을 글로 정리해 보세요.',
    promptPlaceholder: '예) 첫 화면: 오늘의 기분 질문 → 2단계: 추천 전시 매칭 → 결과 카드 이미지 저장',
    xpReward: 60,
    coinReward: 55,
    tip: '디지털 기획에서는 결과 화면에 ‘친구나 SNS에 공유하고 싶은 한 문장’을 설계하는 것이 확산의 핵심입니다.',
  },
  {
    id: 'digital_q3',
    title: '핵심 성과 지표(KPI) 1개와 개선안 적기',
    category: 'digital',
    kind: 'memo',
    description:
      '사전 신청 페이지나 SNS 콘텐츠를 운영할 때, 어떤 숫자(완독률, 전환율 등)를 보고 다음 액션을 바꿀지 적어보세요.',
    promptPlaceholder: '예) 링크 클릭 대비 신청 완료율이 20% 미만이면 신청 폼 입력 항목을 3개 이내로 줄인다.',
    xpReward: 65,
    coinReward: 55,
    tip: '데이터는 평가용 숫자가 아니라 다음 주 콘텐츠를 고칠 구체적인 단서로 쓸 때 힘이 생깁니다.',
  },

  // 아카이빙·커뮤니티형 맞춤 퀘스트 3개
  {
    id: 'archive_q1',
    title: '대화의 문을 여는 아이스브레이킹 질문 1개',
    category: 'archive',
    kind: 'memo',
    description:
      '처음 만난 커뮤니티 참여자들이 어색함 없이 자기 취향을 나눌 수 있는 질문을 만들어 보세요.',
    promptPlaceholder: '예) “올해 나도 모르게 사진첩에 가장 많이 저장해 둔 색감이나 풍경이 있나요?”',
    xpReward: 60,
    coinReward: 50,
    tip: '직업이나 나이를 묻기보다 최근의 감각과 사물을 묻는 질문이 훨씬 깊은 대화를 이끌어냅니다.',
  },
  {
    id: 'archive_q2',
    title: '8페이지 미니 도감(Zine) 목차 구성하기',
    category: 'archive',
    kind: 'memo',
    description:
      '커뮤니티 활동이나 동네 인터뷰를 한 권의 작은 책자로 묶는다면 어떤 3개 챕터로 나눌지 적어보세요.',
    promptPlaceholder: '예) 01. 참여자 책상 위 애착 사물 / 02. 우리가 나눈 질문 리스트 / 03. 다음 모임을 위한 여백',
    xpReward: 60,
    coinReward: 55,
    tip: '기록물은 완벽한 디자인보다 ‘분류 기준(태그·질문)’이 명확할 때 훨씬 오래 읽힙니다.',
  },
  {
    id: 'archive_q3',
    title: '기억을 남기는 소형 굿즈 아이디어 적기',
    category: 'archive',
    kind: 'memo',
    description:
      '참여자들이 모임이 끝난 뒤에도 일상에서 꺼내 쓸 수 있는 가성비 좋은 굿즈 1종을 기획해 보세요.',
    promptPlaceholder: '예) 모임에서 나온 문장 5개가 적힌 책갈피 겸용 리무버블 스티커 세트',
    xpReward: 65,
    coinReward: 55,
    tip: '초보 기획 단계에서는 재고 부담이 적은 지류(엽서·책갈피·스티커) 굿즈부터 소량 테스트하는 것이 안전합니다.',
  },
];

export const SHOP_ITEMS: ShopItem[] = [
  // 공통 필수 아이템 (3종)
  {
    id: 'planner_binder',
    name: '기획서 바인더',
    group: 'common',
    zone: 'desk',
    price: 0,
    description: '제안서와 실행계획, 결과보고서까지 한 권에 엮어내는 기획의 기본기',
    guideTip: '목적-대상-일정-예산 4단 구조 템플릿을 미리 만들어두면 어떤 프로젝트든 빠르게 초안을 짤 수 있어요.',
  },
  {
    id: 'mos_excel',
    name: 'MOS Master · 엑셀',
    group: 'common',
    zone: 'desk',
    price: 45,
    description: '예산안 편성과 지출 결의, 정산 및 타임테이블 관리를 돕는 핵심 오피스 역량',
    guideTip: 'SUMIFS, VLOOKUP과 조건부 서식만 익혀도 문화재단 정산 서류와 예산표를 실수 없이 정리할 수 있습니다.',
  },
  {
    id: 'adsp_note',
    name: 'ADsP · 데이터 노트',
    group: 'common',
    zone: 'desk',
    price: 60,
    description: '관객 만족도 설문과 유입 지표에서 인사이트를 읽어내는 성과 분석 역량',
    guideTip: '단순 방문객 수보다 재방문 의향이나 채널별 전환율처럼 다음 기획을 바꿀 수 있는 핵심 지표를 먼저 정해보세요.',
  },

  // 공연·페스티벌형 (4종)
  {
    id: 'festival_cert',
    name: '공연기획전문가 자격증',
    group: 'festival',
    zone: 'wall',
    price: 70,
    description: '무대 제작, 저작권, 공연장 운영 등 공연 산업 전반의 실무 지식을 증명하는 자격',
    guideTip: '필기 기출 용어(무대 구조, 저작권, 안전법)를 익히며 실제 좋아하는 공연의 크레딧을 함께 분석해 보세요.',
  },
  {
    id: 'cuesheet_board',
    name: '큐시트 클립보드',
    group: 'festival',
    zone: 'desk',
    price: 45,
    description: '오프닝부터 엔딩까지 분 단위 음향·조명·진행 큐를 조율하는 현장 대본 보드',
    guideTip: '시간·진행내용·음향(BGM)·조명·담당자 5개 열을 기준으로 표를 만들고 리허설마다 수정 버전을 남기세요.',
  },
  {
    id: 'sound_guide',
    name: '무대·음향 가이드',
    group: 'festival',
    zone: 'floor',
    price: 55,
    description: '마이크 세팅, 모니터 스피커, 리허설 테이크인 흐름을 익히는 무대 실무서',
    guideTip: '사운드 체크 시 출연진에게 “하울링이나 모니터 밸런스 괜찮으신가요?”를 먼저 묻는 습관이 현장을 살립니다.',
  },
  {
    id: 'safety_manual',
    name: '현장 안전 매뉴얼',
    group: 'festival',
    zone: 'wall',
    price: 60,
    description: '관객 입장·퇴장 동선과 우천·비상 대피 플랜 B를 점검하는 안전 지침서',
    guideTip: '행사 시작 전 비상구 위치, 구급함 위치, 스태프 무전 채널 3가지를 전 스태프가 반드시 공유해야 합니다.',
  },

  // 로컬·공간기획형 (4종)
  {
    id: 'local_cert',
    name: '문화예술전문인 수료증',
    group: 'local',
    zone: 'wall',
    price: 70,
    description: '지역 문화 행정과 공공 프로젝트 기획 역량을 체계적으로 다지는 전문 인증',
    guideTip: '지역문화재단 아카데미나 문화인력 양성 과정을 수료하면 실제 지역 사업 공모 시 큰 밑거름이 됩니다.',
  },
  {
    id: 'local_map',
    name: '로컬 답사 지도',
    group: 'local',
    zone: 'wall',
    price: 45,
    description: '동네 골목, 유휴 공간, 지역 상권과 유동인구 포인트를 표시한 현장 리서치 지도',
    guideTip: '지도 앱의 즐겨찾기 폴더를 ‘채광 좋은 공간’, ‘동네 커뮤니티 거점’ 등으로 나누어 상시 아카이빙해 보세요.',
  },
  {
    id: 'space_blueprint',
    name: '공간 도면 보드',
    group: 'local',
    zone: 'floor',
    price: 60,
    description: '팝업·전시 내부를 입구·체험·휴식 존으로 구획(Zoning)하는 공간 설계 보드',
    guideTip: '줄자로 실제 공간 가로·세로와 콘센트 위치를 재고, 1인당 동선 폭을 최소 1.2m 이상 확보해 배치하세요.',
  },
  {
    id: 'stakeholder_note',
    name: '이해관계자 협업 노트',
    group: 'local',
    zone: 'desk',
    price: 50,
    description: '동네 상인, 지자체, 로컬 크리에이터와의 협의 내용과 일정을 정리하는 소통 노트',
    guideTip: '미팅 후 24시간 내에 합의된 역할과 일정을 3줄로 정리해 공유하면 협업 오해를 크게 줄일 수 있습니다.',
  },

  // 디지털·콘텐츠형 (4종)
  {
    id: 'design_toolbox',
    name: 'Figma · Adobe 툴박스',
    group: 'digital',
    zone: 'desk',
    price: 65,
    description: '웹 와이어프레임과 포스터, 카드뉴스 시안을 직접 구현하는 비주얼 제작 툴',
    guideTip: 'Figma 오토레이아웃과 컴포넌트 기능부터 익히면 기획안 목업과 협업 속도가 몇 배나 빨라집니다.',
  },
  {
    id: 'web_deploy_note',
    name: 'HTML·Vercel 배포 노트',
    group: 'digital',
    zone: 'desk',
    price: 60,
    description: '인터랙티브 웹 기획안을 직접 프로토타이핑해 링크로 공유하는 웹 구현 노트',
    guideTip: '기획서에 말로만 적기보다 작은 인터랙티브 프로토타입을 직접 배포해 보여주면 설득력이 압도적으로 높아집니다.',
  },
  {
    id: 'ga_dashboard',
    name: 'GA 대시보드',
    group: 'digital',
    zone: 'wall',
    price: 55,
    description: '방문자 유입 경로, 체류 시간, 이탈 구간을 데이터로 추적하는 분석 보드',
    guideTip: '캠페인 링크마다 UTM 파라미터를 붙여두면 인스타그램·블로그·포스터 QR 중 어디서 신청이 왔는지 정확히 알 수 있어요.',
  },
  {
    id: 'ai_prompt_book',
    name: 'AI 프롬프트북',
    group: 'digital',
    zone: 'floor',
    price: 45,
    description: '자료 조사, 카피 변주, 시안 프로토타이핑 속도를 높여주는 AI 워크플로우 노트',
    guideTip: 'AI에게 바로 결과물을 맡기기보다 타겟 페르소나, 톤앤매너, 제약 조건을 먼저 입력해 공동 편집자처럼 활용해 보세요.',
  },

  // 아카이빙·커뮤니티형 (4종)
  {
    id: 'notion_archive',
    name: 'Notion 아카이브',
    group: 'archive',
    zone: 'desk',
    price: 45,
    description: '회의록, 인터뷰 원고, 레퍼런스를 태그별로 데이터베이스화하는 기록 시스템',
    guideTip: '속성(날짜·유형·키워드)을 통일해 데이터베이스로 쌓아두면 나중에 도감이나 포트폴리오로 엮기 훨씬 수월합니다.',
  },
  {
    id: 'interview_kit',
    name: '인터뷰 녹음기·카메라',
    group: 'archive',
    zone: 'floor',
    price: 60,
    description: '사람들의 목소리와 현장의 디테일을 생생하게 채집하는 아카이빙 기록 키트',
    guideTip: '인터뷰 전 5분은 가벼운 스몰토크로 긴장을 풀고, 녹음 파일은 당일 바로 클로바노트 등으로 텍스트 초안을 백업하세요.',
  },
  {
    id: 'goods_samplebook',
    name: '굿즈 제작 샘플북',
    group: 'archive',
    zone: 'wall',
    price: 55,
    description: '소책자(Zine), 엽서, 스티커 등 인쇄물 종이 질감과 후가공을 고르는 제작 샘플북',
    guideTip: '인쇄소 발주 전 종이 평량(g)과 재단 여백(도련 3mm)을 체크하면 소량 굿즈도 완성도 높게 제작할 수 있습니다.',
  },
  {
    id: 'community_board',
    name: '커뮤니티 운영 보드',
    group: 'archive',
    zone: 'wall',
    price: 65,
    description: '모임 공지, 참여자 온보딩, 회고 질문을 설계해 건강한 연결을 돕는 운영 보드',
    guideTip: '모임이 끝난 뒤 48시간 안에 현장 사진과 감사 인사, 간단한 회고 폼을 보내면 다음 모임 재참여율이 높아집니다.',
  },
];

export const ROOM_SLOTS: {
  id: RoomSlotId;
  zone: 'wall' | 'desk' | 'floor';
  label: string;
}[] = [
  { id: 'wall-left', zone: 'wall', label: '왼쪽 벽' },
  { id: 'wall-center', zone: 'wall', label: '중앙 벽' },
  { id: 'wall-right', zone: 'wall', label: '오른쪽 벽' },
  { id: 'desk-left', zone: 'desk', label: '책상 왼쪽' },
  { id: 'desk-center', zone: 'desk', label: '책상 중앙' },
  { id: 'desk-right', zone: 'desk', label: '책상 오른쪽' },
  { id: 'floor-left', zone: 'floor', label: '바닥 왼쪽' },
  { id: 'floor-center', zone: 'floor', label: '러그 위' },
  { id: 'floor-right', zone: 'floor', label: '바닥 오른쪽' },
];
