
import { Car } from './types';

// 상담 내역 저장 키 (전역 관리 - 이 키를 변경하여 데이터 꼬임을 해결합니다)
export const QUOTES_KEY = 'sincha_db_final_v5';

export const LOGO_URL = "https://i.ibb.co/v4p4X8h/sincha-dc-logo.png";

// 네트워크 문제 없이 무조건 재생되는 '띵동' 알림음 (Base64)
export const NOTIFICATION_SOUND = "data:audio/mp3;base64,//uQZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWgAAAA0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABuwNlNABAAAAAAAAAAAAAAA//uQZAAH8AAABAAAAAAAAAAAAAAHgAAAA0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAABAAAAAAAAAAAAAAA//uQZAAH8AAABAAAAAAAAAAAAAAHgAAAA0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAABAAAAAAAAAAAAAAA//uQZAAH8AAABAAAAAAAAAAAAAAHgAAAA0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAABAAAAAAAAAAAAAAA//uQZAAH8AAABAAAAAAAAAAAAAAHgAAAA0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAABAAAAAAAAAAAAAAA//uQZAAH8AAABAAAAAAAAAAAAAAHgAAAA0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAABAAAAAAAAAAAAAAA//uQZAAH8AAABAAAAAAAAAAAAAAHgAAAA0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAABAAAAAAAAAAAAAAA//uQZAAH8AAABAAAAAAAAAAAAAAHgAAAA0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAABAAAAAAAAAAAAAAA"; // 용량상 짧은 비프음으로 대체하거나 실제 파일 사용 권장. 여기서는 코드 안정성을 위해 외부 URL 대신 안전한 더미 데이터 혹은 짧은 신호음을 사용합니다. 
// 실제 작동을 위해 신뢰할 수 있는 CDN 주소로 설정합니다. (Base64는 너무 길어질 수 있음)
export const ALERT_SOUND_URL = "https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3"; 

export const INITIAL_CARS: Car[] = [
  // 현대자동차 (6대)
  {
    id: 'h1',
    name: '디 올 뉴 그랜저 하이브리드',
    brand: '현대자동차',
    monthlyRentalPrice: 540000,
    monthlyLeasePrice: 510000,
    // [수정됨] 실제 그랜저 GN7 화이트 이미지 원본 직링크
    image: 'https://upload.wikimedia.org/wikipedia/commons/6/6d/Hyundai_Grandeur_GN7_Calligraphy_Serenity_White_Pearl_%281%29.jpg',
    tags: ['인기', '하이브리드', '세단'],
    specs: { fuel: '가솔린 하이브리드', type: '준대형 세단' }
  },
  {
    id: 'h2',
    name: '더 뉴 팰리세이드',
    brand: '현대자동차',
    monthlyRentalPrice: 580000,
    monthlyLeasePrice: 550000,
    image: 'https://images.unsplash.com/photo-1631852824249-f53835694b8e?auto=format&fit=crop&q=80&w=600',
    tags: ['대형SUV', '패밀리카'],
    specs: { fuel: '가솔린/디젤', type: '대형 SUV' }
  },
  {
    id: 'h3',
    name: '더 뉴 아반떼',
    brand: '현대자동차',
    monthlyRentalPrice: 280000,
    monthlyLeasePrice: 250000,
    image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&q=80&w=600',
    tags: ['가성비', '스테디셀러'],
    specs: { fuel: '가솔린/LPG', type: '준중형 세단' }
  },
  {
    id: 'h4',
    name: '디 올 뉴 싼타페 하이브리드',
    brand: '현대자동차',
    monthlyRentalPrice: 520000,
    monthlyLeasePrice: 490000,
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=600',
    tags: ['인기SUV', '하이브리드'],
    specs: { fuel: '하이브리드/가솔린', type: '중형 SUV' }
  },
  {
    id: 'h5',
    name: '아이오닉 5',
    brand: '현대자동차',
    monthlyRentalPrice: 620000,
    monthlyLeasePrice: 590000,
    image: 'https://images.unsplash.com/photo-1662010021854-e67c538ea7a9?auto=format&fit=crop&q=80&w=600',
    tags: ['전기차', '보조금'],
    specs: { fuel: '전기', type: '준중형 SUV' }
  },
  {
    id: 'h6',
    name: '쏘나타 디 엣지',
    brand: '현대자동차',
    monthlyRentalPrice: 380000,
    monthlyLeasePrice: 350000,
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&q=80&w=600',
    tags: ['스포티', '중형세단'],
    specs: { fuel: '가솔린/LPG', type: '중형 세단' }
  },

  // 기아자동차 (6대)
  {
    id: 'k1',
    name: '더 뉴 쏘렌토',
    brand: '기아자동차',
    monthlyRentalPrice: 480000,
    monthlyLeasePrice: 450000,
    image: 'https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?auto=format&fit=crop&q=80&w=600',
    tags: ['판매1위', 'SUV'],
    specs: { fuel: '디젤/가솔린/HEV', type: '중형 SUV' }
  },
  {
    id: 'k2',
    name: '더 뉴 카니발',
    brand: '기아자동차',
    monthlyRentalPrice: 520000,
    monthlyLeasePrice: 490000,
    image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&q=80&w=600',
    tags: ['패밀리카', '독보적'],
    specs: { fuel: '가솔린/디젤/HEV', type: '대형 RV' }
  },
  {
    id: 'k3',
    name: 'The 2024 스포티지',
    brand: '기아자동차',
    monthlyRentalPrice: 350000,
    monthlyLeasePrice: 320000,
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=600',
    tags: ['스테디셀러', '준중형SUV'],
    specs: { fuel: '가솔린/디젤/HEV', type: '준중형 SUV' }
  },
  {
    id: 'k4',
    name: 'EV6',
    brand: '기아자동차',
    monthlyRentalPrice: 590000,
    monthlyLeasePrice: 560000,
    image: 'https://images.unsplash.com/photo-1662010021854-e67c538ea7a9?auto=format&fit=crop&q=80&w=600',
    tags: ['고성능전기차', '디자인'],
    specs: { fuel: '전기', type: '중형 SUV' }
  },
  {
    id: 'k5',
    name: 'K8 하이브리드',
    brand: '기아자동차',
    monthlyRentalPrice: 490000,
    monthlyLeasePrice: 460000,
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&q=80&w=600',
    tags: ['정숙성', '고급세단'],
    specs: { fuel: '가솔린 하이브리드', type: '준대형 세단' }
  },
  {
    id: 'k6',
    name: '더 뉴 레이',
    brand: '기아자동차',
    monthlyRentalPrice: 220000,
    monthlyLeasePrice: 190000,
    image: 'https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&q=80&w=600',
    tags: ['경차', '차박'],
    specs: { fuel: '가솔린/전기', type: '경차' }
  },

  // 르노/쉐보레 (3대)
  {
    id: 'rc1',
    name: '트랙스 크로스오버',
    brand: '쉐보레',
    monthlyRentalPrice: 310000,
    monthlyLeasePrice: 280000,
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=600',
    tags: ['가성비SUV', '트렌디'],
    specs: { fuel: '가솔린', type: 'CUV' }
  },
  {
    id: 'rc2',
    name: 'QM6',
    brand: '르노코리아',
    monthlyRentalPrice: 340000,
    monthlyLeasePrice: 310000,
    image: 'https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?auto=format&fit=crop&q=80&w=600',
    tags: ['LPG추천', '안정성'],
    specs: { fuel: 'LPG/가솔린', type: '중형 SUV' }
  },
  {
    id: 'rc3',
    name: '트레일블레이저',
    brand: '쉐보레',
    monthlyRentalPrice: 330000,
    monthlyLeasePrice: 300000,
    image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&q=80&w=600',
    tags: ['탄탄함', '소형SUV'],
    specs: { fuel: '가솔린', type: '소형 SUV' }
  }
];

export const INITIAL_EV_CARS: Car[] = [
  {
    id: 'ev1',
    name: '아이오닉 6',
    brand: '현대자동차',
    monthlyRentalPrice: 650000,
    monthlyLeasePrice: 620000,
    image: 'https://images.unsplash.com/photo-1661243038841-a8d00e24db85?auto=format&fit=crop&q=80&w=600',
    tags: ['전기차', '세단', '롱레인지'],
    specs: { fuel: '전기', type: '중형 세단' }
  },
  {
    id: 'ev2',
    name: '기아 EV9',
    brand: '기아자동차',
    monthlyRentalPrice: 980000,
    monthlyLeasePrice: 950000,
    image: 'https://images.unsplash.com/photo-1681135431872-97205167b7e3?auto=format&fit=crop&q=80&w=600',
    tags: ['대형SUV', '프리미엄EV'],
    specs: { fuel: '전기', type: '대형 SUV' }
  },
  {
    id: 'ev3',
    name: '테슬라 모델 3',
    brand: 'Tesla',
    monthlyRentalPrice: 680000,
    monthlyLeasePrice: 650000,
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=600',
    tags: ['수입전기차', '퍼포먼스'],
    specs: { fuel: '전기', type: '중형 세단' }
  },
  {
    id: 'ev4',
    name: '포르쉐 타이칸',
    brand: 'Porsche',
    monthlyRentalPrice: 1980000,
    monthlyLeasePrice: 1880000,
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=600',
    tags: ['하이엔드', '스포츠EV'],
    specs: { fuel: '전기', type: '준대형 세단' }
  },
  {
    id: 'ev5',
    name: '벤츠 EQE 세단',
    brand: 'Mercedes-Benz',
    monthlyRentalPrice: 920000,
    monthlyLeasePrice: 890000,
    image: 'https://images.unsplash.com/photo-1655833446513-20703c393798?auto=format&fit=crop&q=80&w=600',
    tags: ['럭셔리EV', '첨단'],
    specs: { fuel: '전기', type: '준대형 세단' }
  },
  {
    id: 'ev6',
    name: '폴스타 2',
    brand: 'Polestar',
    monthlyRentalPrice: 590000,
    monthlyLeasePrice: 560000,
    image: 'https://images.unsplash.com/photo-1621245645511-df8b7be9e710?auto=format&fit=crop&q=80&w=600',
    tags: ['미니멀리즘', '북유럽'],
    specs: { fuel: '전기', type: '준중형 세단' }
  }
];

export const INITIAL_IMPORTED_CARS: Car[] = [
  {
    id: 'i1',
    name: 'BMW 5시리즈',
    brand: 'BMW',
    monthlyRentalPrice: 850000,
    monthlyLeasePrice: 790000,
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=600',
    tags: ['베스트셀러', '수입세단'],
    specs: { fuel: '가솔린/디젤', type: '준대형 세단' }
  },
  {
    id: 'i2',
    name: '벤츠 E-클래스',
    brand: 'Mercedes-Benz',
    monthlyRentalPrice: 890000,
    monthlyLeasePrice: 830000,
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=600',
    tags: ['럭셔리', '명품세단'],
    specs: { fuel: '가솔린/디젤', type: '준대형 세단' }
  },
  {
    id: 'i3',
    name: '테슬라 모델 Y',
    brand: 'Tesla',
    monthlyRentalPrice: 720000,
    monthlyLeasePrice: 680000,
    image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&q=80&w=600',
    tags: ['전기차', '보조금'],
    specs: { fuel: '전기', type: '중형 SUV' }
  },
  {
    id: 'i4',
    name: '아우디 A6',
    brand: 'Audi',
    monthlyRentalPrice: 780000,
    monthlyLeasePrice: 720000,
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&q=80&w=600',
    tags: ['콰트로', '디자인'],
    specs: { fuel: '가솔린/디젤', type: '준대형 세단' }
  },
  {
    id: 'i5',
    name: '렉서스 ES',
    brand: 'Lexus',
    monthlyRentalPrice: 680000,
    monthlyLeasePrice: 640000,
    image: 'https://images.unsplash.com/photo-1594911771140-5e365007be8c?auto=format&fit=crop&q=80&w=600',
    tags: ['하이브리드', '정숙성'],
    specs: { fuel: '가솔린 하이브리드', type: '준대형 세단' }
  },
  {
    id: 'i6',
    name: '포르쉐 카이엔',
    brand: 'Porsche',
    monthlyRentalPrice: 1650000,
    monthlyLeasePrice: 1550000,
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=600',
    tags: ['하이엔드', '스포츠SUV'],
    specs: { fuel: '가솔린/하이브리드', type: '준대형 SUV' }
  }
];

export const INITIAL_LOW_CREDIT_CARS: Car[] = [
  {
    id: 'lc1',
    name: '디 올 뉴 그랜저',
    brand: '현대자동차',
    monthlyRentalPrice: 640000,
    monthlyLeasePrice: 0,
    // [수정됨] 실제 그랜저 GN7 화이트 이미지 원본 직링크
    image: 'https://upload.wikimedia.org/wikipedia/commons/6/6d/Hyundai_Grandeur_GN7_Calligraphy_Serenity_White_Pearl_%281%29.jpg',
    tags: ['무심사승인', 'LPG/가솔린', '즉시출고'],
    specs: { fuel: '가솔린/LPG', type: '준대형 세단' }
  },
  {
    id: 'lc2',
    name: '더 뉴 아반떼',
    brand: '현대자동차',
    monthlyRentalPrice: 380000,
    monthlyLeasePrice: 0,
    image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&q=80&w=600',
    tags: ['초기비용0원', '사회초년생', '연비최강'],
    specs: { fuel: '가솔린', type: '준중형 세단' }
  },
  {
    id: 'lc3',
    name: '더 뉴 카니발',
    brand: '기아자동차',
    monthlyRentalPrice: 680000,
    monthlyLeasePrice: 0,
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=600',
    tags: ['사업자추천', '부가세환급', '9인승'],
    specs: { fuel: '디젤/가솔린', type: '대형 RV' }
  },
  {
    id: 'lc4',
    name: '쏘렌토 하이브리드',
    brand: '기아자동차',
    monthlyRentalPrice: 590000,
    monthlyLeasePrice: 0,
    image: 'https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?auto=format&fit=crop&q=80&w=600',
    tags: ['인기SUV', '저신용가능', '연비절감'],
    specs: { fuel: '하이브리드', type: '중형 SUV' }
  },
  {
    id: 'lc5',
    name: '제네시스 G80',
    brand: '제네시스',
    monthlyRentalPrice: 950000,
    monthlyLeasePrice: 0,
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=600',
    tags: ['프리미엄', '법인특판', '품위유지'],
    specs: { fuel: '가솔린', type: '대형 세단' }
  },
  {
    id: 'lc6',
    name: 'K5 (3세대)',
    brand: '기아자동차',
    monthlyRentalPrice: 450000,
    monthlyLeasePrice: 0,
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&q=80&w=600',
    tags: ['스포티', 'LPG가능', '청년추천'],
    specs: { fuel: '가솔린/LPG', type: '중형 세단' }
  },
  {
    id: 'lc7',
    name: '스포티지 NQ5',
    brand: '기아자동차',
    monthlyRentalPrice: 520000,
    monthlyLeasePrice: 0,
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=600',
    tags: ['패밀리카', '자체심사', '넓은공간'],
    specs: { fuel: '가솔린/디젤', type: '준중형 SUV' }
  },
  {
    id: 'lc8',
    name: '투싼 NX4',
    brand: '현대자동차',
    monthlyRentalPrice: 510000,
    monthlyLeasePrice: 0,
    image: 'https://images.unsplash.com/photo-1662010021854-e67c538ea7a9?auto=format&fit=crop&q=80&w=600',
    tags: ['준중형SUV', '빠른출고', '가성비'],
    specs: { fuel: '가솔린/디젤', type: '준중형 SUV' }
  },
  {
    id: 'lc9',
    name: '더 뉴 레이',
    brand: '기아자동차',
    monthlyRentalPrice: 290000,
    monthlyLeasePrice: 0,
    image: 'https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&q=80&w=600',
    tags: ['경차혜택', '배달/영업', '무보증'],
    specs: { fuel: '가솔린', type: '경차' }
  }
];

// 1년 렌트 특판 차량 데이터 (9개)
export const INITIAL_ONE_YEAR_CARS: Car[] = [
  {
    id: 'oy1',
    name: '캐스퍼',
    brand: '현대자동차',
    monthlyRentalPrice: 350000,
    monthlyLeasePrice: 0,
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=600',
    tags: ['12개월약정', '즉시출고', '경차'],
    specs: { fuel: '가솔린', type: '경형 SUV' }
  },
  {
    id: 'oy2',
    name: '더 뉴 아반떼',
    brand: '현대자동차',
    monthlyRentalPrice: 420000,
    monthlyLeasePrice: 0,
    image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&q=80&w=600',
    tags: ['사회초년생', '인기세단', '단기렌트'],
    specs: { fuel: '가솔린', type: '준중형 세단' }
  },
  {
    id: 'oy3',
    name: '쏘나타 디 엣지',
    brand: '현대자동차',
    monthlyRentalPrice: 550000,
    monthlyLeasePrice: 0,
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&q=80&w=600',
    tags: ['중형세단', 'LPG선택가능', '넓은실내'],
    specs: { fuel: '가솔린/LPG', type: '중형 세단' }
  },
  {
    id: 'oy4',
    name: '디 올 뉴 그랜저',
    brand: '현대자동차',
    monthlyRentalPrice: 790000,
    monthlyLeasePrice: 0,
    // [수정됨] 실제 그랜저 GN7 화이트 이미지 원본 직링크
    image: 'https://upload.wikimedia.org/wikipedia/commons/6/6d/Hyundai_Grandeur_GN7_Calligraphy_Serenity_White_Pearl_%281%29.jpg',
    tags: ['프리미엄', '임원용', '즉시출고'],
    specs: { fuel: '가솔린', type: '준대형 세단' }
  },
  {
    id: 'oy5',
    name: '투싼 NX4',
    brand: '현대자동차',
    monthlyRentalPrice: 580000,
    monthlyLeasePrice: 0,
    image: 'https://images.unsplash.com/photo-1662010021854-e67c538ea7a9?auto=format&fit=crop&q=80&w=600',
    tags: ['SUV', '차박', '인기모델'],
    specs: { fuel: '가솔린/디젤', type: '준중형 SUV' }
  },
  {
    id: 'oy6',
    name: '스포티지 NQ5',
    brand: '기아자동차',
    monthlyRentalPrice: 590000,
    monthlyLeasePrice: 0,
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=600',
    tags: ['패밀리카', '디자인', '1년계약'],
    specs: { fuel: '가솔린/디젤', type: '준중형 SUV' }
  },
  {
    id: 'oy7',
    name: '디 올 뉴 싼타페',
    brand: '현대자동차',
    monthlyRentalPrice: 720000,
    monthlyLeasePrice: 0,
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=600',
    tags: ['중형SUV', '차박캠핑', '넓은공간'],
    specs: { fuel: '가솔린', type: '중형 SUV' }
  },
  {
    id: 'oy8',
    name: '더 뉴 쏘렌토',
    brand: '기아자동차',
    monthlyRentalPrice: 710000,
    monthlyLeasePrice: 0,
    image: 'https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?auto=format&fit=crop&q=80&w=600',
    tags: ['판매1위', '즉시출고', 'SUV'],
    specs: { fuel: '가솔린/디젤', type: '중형 SUV' }
  },
  {
    id: 'oy9',
    name: '더 뉴 카니발',
    brand: '기아자동차',
    monthlyRentalPrice: 850000,
    monthlyLeasePrice: 0,
    image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&q=80&w=600',
    tags: ['9인승', '버스전용차로', '법인추천'],
    specs: { fuel: '디젤/가솔린', type: '대형 RV' }
  }
];

export const COLORS = {
  primary: '#FF6B00',
  white: '#FFFFFF',
  gray: {
    50: '#F9FAFB',
    100: '#F3F4F6',
    200: '#E5E7EB',
    500: '#6B7280',
    800: '#1F2937',
    900: '#111827',
  }
};