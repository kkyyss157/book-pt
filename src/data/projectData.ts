export interface OverviewRow {
  label: string;
  value: string;
  subValue?: string;
  note?: string;
}

export interface PremiumPoint {
  index: string;
  title: string;
  summary: string;
  metric: string;
}

export type LandmarkCategory = 'all' | 'transit' | 'nature' | 'life';

export interface LandmarkItem {
  id: string;
  category: Exclude<LandmarkCategory, 'all'>;
  categoryLabel: string;
  name: string;
  distance: string;
  description: string;
  x: number;
  y: number;
}

export interface RoomSpec {
  id: string;
  name: string;
  dimension: string;
  detail: string;
}

export interface UnitTypeSpec {
  id: '83A1' | '83A2' | '83B';
  code: string;
  title: string;
  structure: string;
  units: number;
  exclusiveArea: string;
  commonArea: string;
  contractArea: string;
  rooms: string;
  highlights: string[];
  roomSpecs: RoomSpec[];
}

export const IMAGES = {
  hero: '/src/assets/images/hero_landmark_towers_1797083340948.jpg',
  courtyard: '/src/assets/images/exterior_park_plaza_1797083341551.jpg',
  living: '/src/assets/images/interior_living_suite_1797083341714.jpg',
  master: '/src/assets/images/interior_master_suite_1797083343189.jpg',
  community: '/src/assets/images/community_sky_lounge_1797083342508.jpg',
} as const;

export const PROJECT_INFO = {
  brand: '북청라 푸르지오 트레시엘',
  englishTitle: 'BUKCHEONGNA PRUGIO TRESCIEL',
  phone: '1800-6679',
  smsReceiverPhone: '010-2639-7525',
  address: '인천광역시 서구 경서3구역 도시개발지구 25블록 1롯트',
  modelHouseAddress: '인천광역시 서구 경서동 950-10 일대 (사전예약 후 상세 위치 문자 발송)',
  hours: '매일 10:00 ~ 18:00 (연중무휴 · 1:1 전담 상담제)',
};

export const HERO_KPI_ITEMS = [
  { label: '사업위치', value: '인천 서구 경서3구역 25블록' },
  { label: '건축규모', value: '지하 4층 ~ 지상 최고 49층 · 6개동' },
  { label: '총 공급세대', value: '1,522실 (전용 83㎡ 단일형)' },
  { label: '평면특화', value: '전 세대 3Room · 2Bath · 풀옵션' },
];

export const OVERVIEW_TABLE: OverviewRow[] = [
  { label: '단지명', value: '북청라 푸르지오 트레시엘' },
  { label: '대지위치', value: '인천광역시 서구 경서3구역 도시개발지구 25블록 1롯트' },
  { label: '건축규모', value: '지하 4층 ~ 지상 최고 49층, 총 6개동' },
  {
    label: '공급규모',
    value: '총 1,522실',
    subValue: '(83㎡ A1 761실 · 83㎡ A2 264실 · 83㎡ B 497실)',
  },
  {
    label: '주택유형',
    value: '주거용 오피스텔',
    subValue: '(전 세대 전용 83㎡ 아파트형 평면)',
  },
  {
    label: '주요 커뮤니티',
    value: '피트니스클럽 · 실내골프연습장',
    subValue: '그리너리 스튜디오 · 공유오피스 · 키즈룸',
  },
];

export const PREMIUM_POINTS: PremiumPoint[] = [
  {
    index: '01',
    title: '49층 초고층 랜드마크 스카이라인',
    summary:
      '북청라 권역을 대표하는 최고 49층 6개동, 총 1,522실 규모의 대단지로 탁 트인 조망과 압도적인 외관 디자인을 갖췄습니다.',
    metric: '최고 49층 · 1,522실',
  },
  {
    index: '02',
    title: '청라국제도시 생활권 직접 공유',
    summary:
      '청라호수공원, 대형마트, 학원가 등 완성된 청라국제도시의 생활 인프라를 인접 거리에서 편리하게 누릴 수 있습니다.',
    metric: '청라 핵심인프라 인접',
  },
  {
    index: '03',
    title: '공항철도·서울 7호선(예정) 쾌속 교통망',
    summary:
      '공항철도 청라국제도시역과 수도권제2순환고속도로, 인천국제공항고속도로(청라IC)를 통해 서울 및 수도권 진입이 수월합니다.',
    metric: '청라IC · 공항철도',
  },
  {
    index: '04',
    title: '연희공원·공촌천이 선사하는 쾌적한 자연',
    summary:
      '연희공원 도시공원 특례사업과 공촌천 수변 산책로, 베어즈베스트 GC가 인접해 도심 속 여유로운 파크 라이프를 실현합니다.',
    metric: '연희공원 · 공촌천 인접',
  },
  {
    index: '05',
    title: '전 세대 전용 83㎡ 아파트형 3Room 설계',
    summary:
      '실수요 선호도가 가장 높은 83㎡ 단일 평형에 3Room·2Bath, 드레스룸, 다용도실 및 빌트인 가전을 더해 공간 효율을 높였습니다.',
    metric: '4Bay 판상형 / 타워형',
  },
  {
    index: '06',
    title: '청약통장 부담 없는 합리적 내 집 마련',
    summary:
      '주거용 오피스텔 공급으로 청약통장 유무와 관계없이 상담 및 계약이 가능하며, 실거주와 미래가치를 동시에 고려할 수 있습니다.',
    metric: '선착순 동·호수 지정 상담',
  },
];

export const LANDMARKS: LandmarkItem[] = [
  {
    id: 'cheongna-station',
    category: 'transit',
    categoryLabel: '교통 인프라',
    name: '공항철도 청라국제도시역',
    distance: '차량 약 6분',
    description: '공항철도 이용 시 김포공항, 마곡, 홍대입구, 서울역까지 환승 없이 쾌속 연결됩니다.',
    x: 24,
    y: 34,
  },
  {
    id: 'line7-ext',
    category: 'transit',
    categoryLabel: '교통 인프라',
    name: '서울 7호선 청라 연장선(예정)',
    distance: '인접 추진 노선',
    description: '향후 개통 시 강남 및 서울 주요 업무지구로의 접근성이 크게 향상될 예정입니다.',
    x: 42,
    y: 66,
  },
  {
    id: 'cheongna-ic',
    category: 'transit',
    categoryLabel: '교통 인프라',
    name: '인천국제공항고속도로 청라IC',
    distance: '차량 약 5분',
    description: '북인천IC·청라IC 및 수도권제2순환고속도로를 통해 수도권 전역으로 빠르게 이동합니다.',
    x: 72,
    y: 25,
  },
  {
    id: 'yeonhui-park',
    category: 'nature',
    categoryLabel: '자연 · 조망',
    name: '연희공원 (도시공원 특례사업)',
    distance: '도보 생활권',
    description: '단지 남측으로 펼쳐진 대규모 생태공원으로 사계절 산책과 쾌적한 공원 조망을 누립니다.',
    x: 68,
    y: 60,
  },
  {
    id: 'gongchon-stream',
    category: 'nature',
    categoryLabel: '자연 · 조망',
    name: '공촌천 수변 산책로 & 아라뱃길',
    distance: '인접 수변공간',
    description: '자전거 도로와 수변 산책로가 잘 정비되어 여유로운 여가와 운동을 즐길 수 있습니다.',
    x: 45,
    y: 24,
  },
  {
    id: 'starfield-cheongna',
    category: 'life',
    categoryLabel: '생활 · 개발호재',
    name: '스타필드 청라 (예정)',
    distance: '차량 약 7분',
    description: '멀티스타디움과 대형 복합쇼핑몰이 결합된 초대형 랜드마크 개발이 진행 중입니다.',
    x: 22,
    y: 56,
  },
  {
    id: 'asan-hospital',
    category: 'life',
    categoryLabel: '생활 · 개발호재',
    name: '청라의료복합타운 (서울아산병원청라 예정)',
    distance: '차량 약 8분',
    description: '대형 종합병원과 의료 바이오 연구시설이 조성되어 수준 높은 의료 인프라가 기대됩니다.',
    x: 33,
    y: 78,
  },
  {
    id: 'hana-town',
    category: 'life',
    categoryLabel: '생활 · 개발호재',
    name: '하나금융타운 · 청라 커낼웨이',
    distance: '차량 약 6분',
    description: '금융 본사 이전 수요와 함께 청라 중심상업지구의 다양한 편의시설을 이용하기 좋습니다.',
    x: 56,
    y: 76,
  },
];

export const UNIT_TYPES: UnitTypeSpec[] = [
  {
    id: '83A1',
    code: '83㎡ A1',
    title: '전용 83㎡ A1 타입',
    structure: '4Bay 판상형 맞통풍 구조 · 방 3 · 욕실 2',
    units: 761,
    exclusiveArea: '83.74㎡',
    commonArea: '38.12㎡',
    contractArea: '172.45㎡',
    rooms: '방 3 · 욕실 2 · 드레스룸 · 다용도실',
    highlights: [
      '채광과 환기가 뛰어난 4Bay 판상형 주력 평면 (761실)',
      'ㄷ자형 대면형 주방과 넉넉한 다용도실 동선 설계',
      '안방 대형 드레스룸 및 현관 수납 팬트리 제공',
    ],
    roomSpecs: [
      { id: 'living', name: '거실', dimension: '4.5m × 4.2m', detail: '남향 위주 배치로 일조량이 풍부한 와이드 거실' },
      { id: 'kitchen', name: '주방/식당', dimension: '3.8m × 3.4m', detail: '아일랜드 식탁과 연계된 ㄷ자형 효율 주방 및 다용도실' },
      { id: 'master', name: '안방 + 드레스룸', dimension: '3.6m × 3.9m', detail: '부부 전용 욕실과 워크인 드레스룸이 통합된 마스터 존' },
      { id: 'bed2', name: '침실 2', dimension: '3.0m × 3.3m', detail: '자녀방 또는 홈오피스로 활용 가능한 독립 침실' },
      { id: 'bed3', name: '침실 3', dimension: '2.9m × 3.2m', detail: '붙박이장 설치로 수납력을 극대화한 세컨드 룸' },
    ],
  },
  {
    id: '83A2',
    code: '83㎡ A2',
    title: '전용 83㎡ A2 타입',
    structure: '실속형 판상형 구조 · 방 3 · 욕실 2',
    units: 264,
    exclusiveArea: '83.52㎡',
    commonArea: '37.98㎡',
    contractArea: '171.88㎡',
    rooms: '방 3 · 욕실 2 · 드레스룸 · 다용도실',
    highlights: [
      'A1 타입의 장점을 계승한 실용적 공간 분리 설계 (264실)',
      '복도 수납장과 팬트리로 사계절 생활용품 정리 용이',
      '거실·주방 일체형 구조로 가족 소통 중심 공간 구현',
    ],
    roomSpecs: [
      { id: 'living', name: '거실', dimension: '4.4m × 4.1m', detail: '개방감 높은 우물천장과 간접조명 적용 거실' },
      { id: 'kitchen', name: '주방/식당', dimension: '3.6m × 3.3m', detail: '빌트인 가전과 연계된 깔끔한 동선의 주방' },
      { id: 'master', name: '안방 + 드레스룸', dimension: '3.5m × 3.8m', detail: '프라이버시를 고려한 안방 및 파우더·드레스룸' },
      { id: 'bed2', name: '침실 2', dimension: '3.0m × 3.2m', detail: '채광창을 확보한 쾌적한 자녀 침실' },
      { id: 'bed3', name: '침실 3', dimension: '2.8m × 3.1m', detail: '서재·게스트룸으로 유연하게 활용 가능한 공간' },
    ],
  },
  {
    id: '83B',
    code: '83㎡ B',
    title: '전용 83㎡ B 타입',
    structure: '2면 개방 타워형 구조 · 방 3 · 욕실 2',
    units: 497,
    exclusiveArea: '83.91㎡',
    commonArea: '38.40㎡',
    contractArea: '173.12㎡',
    rooms: '방 3 · 욕실 2 · 대형 LDK · 드레스룸',
    highlights: [
      '양면 파노라마 창호로 극대화된 개방감과 조망권 (497실)',
      '공용 공간(거실·주방)과 침실 영역의 완벽한 프라이버시 분리',
      '초고층 호실 기준 연희공원·청라 스카이라인 2면 조망',
    ],
    roomSpecs: [
      { id: 'living', name: '이면개방 거실', dimension: '4.6m × 4.5m', detail: '2면 창호 설계로 파노라마 뷰가 펼쳐지는 코너형 거실' },
      { id: 'kitchen', name: '오픈 다이닝 주방', dimension: '3.9m × 3.5m', detail: '거실과 자연스럽게 이어지는 호텔식 LDK 다이닝' },
      { id: 'master', name: '안방 + 드레스룸', dimension: '3.7m × 3.8m', detail: '넓은 수납장을 갖춘 마스터 스위트룸' },
      { id: 'bed2', name: '침실 2', dimension: '3.1m × 3.2m', detail: '독립적인 동선으로 프라이버시가 보장되는 침실' },
      { id: 'bed3', name: '침실 3', dimension: '2.9m × 3.1m', detail: '취미 공간 및 다목적 침실 구성' },
    ],
  },
];

export const COMMUNITY_SPACES = [
  {
    title: '피트니스 · GX 클럽',
    detail: '최신 유산소·웨이트 머신과 다목적 그룹 트레이닝 공간이 마련되어 사계절 건강한 일상을 지원합니다.',
  },
  {
    title: '실내 골프연습장',
    detail: '전 타석 스크린 및 스윙 분석 시스템을 갖춘 입주민 전용 골프 라운지에서 여유로운 라운딩을 즐기세요.',
  },
  {
    title: '그리너리 스튜디오 · 공유오피스',
    detail: '재택근무와 개인 학습을 위한 1인 스터디룸, 미팅룸 및 북카페형 라운지를 제공합니다.',
  },
  {
    title: '맘스라운지 · 키즈룸 · 시니어클럽',
    detail: '전 세대가 단지 내에서 안심하고 교류할 수 있는 맞춤형 세대별 커뮤니티 시설을 조성합니다.',
  },
];
