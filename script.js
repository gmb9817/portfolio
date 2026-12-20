(() => {
  'use strict';
  const themeKey = 'portfolio-theme';
  const systemTheme = matchMedia('(prefers-color-scheme: dark)');
  const themeButtons = document.querySelectorAll('[data-theme-choice]');
  let preference = null;
  try {
    const saved = localStorage.getItem(themeKey);
    if (saved === 'light' || saved === 'dark') preference = saved;
  } catch {}

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#171719' : '#ffffff';
    themeButtons.forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.themeChoice === theme));
    });
  }
  themeButtons.forEach(button => button.addEventListener('click', () => {
    preference = button.dataset.themeChoice;
    applyTheme(preference);
    try { localStorage.setItem(themeKey, preference); } catch {}
  }));
  systemTheme.addEventListener('change', event => {
    if (preference === null) applyTheme(event.matches ? 'dark' : 'light');
  });
  window.addEventListener('storage', event => {
    if (event.key !== themeKey && event.key !== null) return;
    preference = event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : null;
    applyTheme(preference || (systemTheme.matches ? 'dark' : 'light'));
  });
  applyTheme(preference || (systemTheme.matches ? 'dark' : 'light'));
})();

const view = document.querySelector('#view');
const navLinks = Array.from(document.querySelectorAll('[data-route]'));
const lightbox = document.querySelector('#lightbox');
const lightboxImage = document.querySelector('#lightbox-image');
const lightboxTitle = document.querySelector('#lightbox-title');
const lightboxCaption = document.querySelector('#lightbox-caption');

const html = String.raw;

const PROJECTS = [
  {
    slug: 'llm-robustness',
    number: '01',
    category: 'AI & Research',
    title: 'LLM Robustness Evaluation',
    tagline: 'Spectral-Gradient Hybrid Optimization',
    summary: 'Jacobian SVD와 GCG를 결합해 LLM 프롬프트 최적화의 안정성과 탈출 능력을 분석한 연구입니다. 포트폴리오에서는 AI 안전성·강건성 평가 프로젝트로 정리했습니다.',
    proof: 'AI를 수학적 도구와 실험으로 분석한 핵심 연구',
    role: '연구 설계, 구현, 실험 비교, 결과 분석',
    period: '2025.12',
    tags: ['AI Safety', 'LLM', 'Jacobian', 'SVD', 'GCG', 'Optimization'],
    links: [['Research PDF', './assets/research/llm-robustness.pdf']],
    results: [
      ['0.56±0.34', 'Hybrid 평균 손실'],
      ['100%', '5개 타겟 기준 성공률'],
      ['64.4%', 'GCG 대비 손실 개선']
    ],
    details: [
      ['문제의식', 'LLM의 안전성과 강건성을 평가하려면, 모델이 특정 목표 출력으로 유도되는 과정에서 어떤 최적화 방법이 안정적인지 비교할 필요가 있습니다. 이 연구는 GCG의 안정성과 SVD 기반 스펙트럼 방향의 탈출 능력을 함께 분석했습니다.'],
      ['접근 방법', '평상시에는 Greedy Coordinate Gradient를 사용하고, 손실 개선이 정체되는 구간에서는 자코비안 SVD로 얻은 방향을 이용해 더 큰 탐색을 수행하는 하이브리드 전환 메커니즘을 설계했습니다.'],
      ['실험 결과', 'Llama-3.2-1B 모델과 5개의 synthetic target prompt를 기준으로 비교했을 때, Hybrid 방법은 평균 손실 0.56±0.34, 100% 성공률, GCG 대비 64.4% 손실 개선을 보였습니다.'],
      ['의미', 'SVD를 단독 최적화 방법으로 쓰기보다, GCG가 local minimum에 갇혔을 때 탈출용으로 사용하는 것이 더 안정적이라는 결론을 얻었습니다. 포트폴리오에서는 “AI를 수학적으로 이해하고 실험으로 검증한 사례”로 배치했습니다.']
    ]
  },
  {
    slug: 'ai-math',
    number: '02',
    category: 'AI & Research',
    title: 'AI Math',
    tagline: 'AI 학습을 위한 수학·모델 실습 웹사이트',
    summary: '퍼셉트론, 텍스트 데이터, 숫자 인식, 해밍 거리, 합성곱 필터, 풀링, CNN 파이프라인, 객체 탐지 등 AI 입문 개념을 웹 기반 자료로 정리한 프로젝트입니다.',
    proof: 'AI 기초 개념을 설명 가능한 자료로 구조화',
    role: '기획, 콘텐츠 구성, 웹 구현, GitHub Pages 배포',
    period: '2026',
    tags: ['JavaScript', 'HTML', 'AI Education', 'MNIST', 'CNN', 'GitHub Pages'],
    links: [
      ['Demo', 'https://gmb9817.github.io/AImath/'],
      ['GitHub', 'https://github.com/gmb9817/AImath']
    ],
    details: [
      ['목적', 'AI를 처음 공부할 때 필요한 수학 개념과 모델 구조가 흩어져 있어, 직접 정리하고 실습 가능한 웹페이지로 만들었습니다. 단순 요약이 아니라 사용자가 직접 보고 조작하며 이해할 수 있는 구성을 목표로 했습니다.'],
      ['구성', '퍼셉트론, 텍스트 데이터, 숫자 인식, 해밍 거리, Quick Draw, 합성곱 필터 실습, 풀링과 정규화, CNN 파이프라인, 객체 탐지 등을 다루도록 구성했습니다.'],
      ['의미', 'AI를 사용하는 경험뿐 아니라 AI의 기초 개념을 설명하고 재구성하는 능력을 보여줍니다. LLM Robustness 프로젝트와 함께 “수학 기반 AI” 흐름을 만드는 역할을 합니다.']
    ]
  },
  {
    slug: 'techcone-ai-hackathon',
    number: '03',
    category: 'AI & Research',
    title: '과학관-지역연계 AI 해커톤',
    tagline: 'AI로 과학문화와 지역을 잇는 아이디어 발굴',
    summary: '국립중앙과학관 주최 TechConE 행사 중 2025 과학관-지역연계 AI 해커톤에 참여해, AI를 실제 지역·과학문화 맥락에 적용하는 아이디어를 다룬 활동입니다.',
    proof: 'AI를 실제 문제와 연결해본 활동 경험',
    role: '팀 기반 아이디어 구체화 및 문제 정의',
    period: '2025.09.12',
    tags: ['AI Hackathon', 'Idea Design', 'Science Culture', 'Team Project'],
    image: './assets/certificate-ai-hackathon.jpg',
    imageTitle: '2025 과학관-지역연계 AI 해커톤',
    links: [],
    details: [
      ['활동 주제', 'AI를 활용해 과학문화와 지역을 연결하는 아이디어를 발굴하는 해커톤에 참여했습니다. 모델 성능만 보는 활동이 아니라, 사용자와 지역, 과학문화라는 맥락을 함께 고려한 경험입니다.'],
      ['의미', 'AI 연구와 수학적 분석 중심의 프로젝트에 더해, AI를 실제 문제 해결과 서비스 기획 관점으로 연결한 활동으로 정리했습니다.']
    ]
  },
  {
    slug: 'matlang',
    number: '04',
    category: 'Systems & Foundations',
    title: 'Matlang',
    tagline: 'Rust 기반 MATLAB-compatible language system',
    summary: 'MATLAB-compatible 언어 시스템을 목표로 하는 컴파일러·런타임 프로젝트입니다. 파서, 의미 분석, HIR, 최적화, 코드 생성, 바이트코드 실행 등 언어 시스템의 흐름을 다룹니다.',
    proof: '컴파일러와 런타임 구조를 직접 다루는 CS 기초 구현력',
    role: '언어 시스템 구조 설계 및 구현 경험 정리',
    period: 'GitHub project',
    tags: ['Rust', 'Compiler', 'Parser', 'Runtime', 'Bytecode'],
    links: [['GitHub', 'https://github.com/gmb9817/Matlang']],
    details: [
      ['구현 범위', '문법 파싱에서 의미 분석, HIR, 최적화, 코드 생성, 직렬화된 바이트코드 아티팩트와 번들, 인터프리터와 바이트코드 실행으로 이어지는 구조를 다룹니다.'],
      ['기초 역량', 'AI 프로젝트와 별개로 컴파일러, 런타임, 타입·값 모델 같은 낮은 레벨의 구현 경험을 보여줍니다. 포트폴리오에서 “기초가 탄탄하다”는 인상을 가장 강하게 만드는 프로젝트입니다.'],
      ['연결성', '수학 계산 언어를 다루는 프로젝트이기 때문에 장기적으로 수치 계산, 모델 실험, AI 도구 구현과도 연결될 수 있습니다.']
    ]
  },
  {
    slug: 'dbcord',
    number: '05',
    category: 'Systems & Foundations',
    title: 'dbcord',
    tagline: 'Discord-native database experiment',
    summary: 'Discord의 서버, 카테고리, 채널, 메시지, 첨부파일 구조를 데이터베이스 구성 요소처럼 해석한 실험적 데이터베이스 프로젝트입니다.',
    proof: '외부 플랫폼을 데이터 저장 구조로 재해석',
    role: '스키마·인덱스·CRUD·검증 흐름 설계',
    period: 'GitHub project',
    tags: ['Python', 'Database', 'Discord API', 'Schema', 'Testing'],
    links: [['GitHub', 'https://github.com/gmb9817/dbcord']],
    details: [
      ['핵심 아이디어', 'Guild를 database instance, category를 namespace, text channel을 table 또는 secondary index, message를 row 또는 index entry, attachment를 blob 또는 snapshot으로 해석했습니다.'],
      ['구현 범위', 'init, CRUD, find, inspect, export, verify, reindex, vacuum, snapshot 같은 명령 흐름과 스키마 검증, 첨부파일 기반 blob row, 테스트 구조를 다룹니다.'],
      ['의미', '완성된 상용 데이터베이스가 아니라 실험 프로젝트라는 점을 분명히 하되, 시스템을 추상화하고 제약이 있는 플랫폼 위에서 데이터 구조를 설계한 경험을 보여줍니다.']
    ]
  },
  {
    slug: 'starscript',
    number: '06',
    category: 'Systems & Foundations',
    title: 'starscript',
    tagline: '직접 설계한 프로그래밍 언어 실험',
    summary: '변수, 함수, 조건문, 반복문, 사용자 정의 타입, 모듈, always block 등을 포함한 프로그래밍 언어 실험입니다.',
    proof: '문법, 타입, 스코프, 실행 모델을 직접 고민한 프로젝트',
    role: '언어 문법 설계 및 인터프리터 구현 실험',
    period: 'GitHub project',
    tags: ['Python', 'Programming Language', 'Interpreter', 'Syntax'],
    links: [['GitHub', 'https://github.com/gmb9817/star']],
    details: [
      ['구현 범위', '정수, 실수, 문자열, 불리언, 리스트 같은 기본 타입과 함수 선언, if/elif/else, while, break/continue, 사용자 정의 타입, 모듈 사용 등을 다룹니다.'],
      ['확장 요소', 'always block처럼 일정 간격으로 실행되는 구조를 포함해 단순 계산기 수준을 넘어 언어 설계 실험을 확장했습니다.'],
      ['의미', '프로그래밍 언어를 직접 만드는 경험은 파싱, 스코프, 타입, 실행 모델의 기초를 보여줍니다. Matlang과 함께 시스템 구현 역량을 보강합니다.']
    ]
  },
  {
    slug: 'hydrogen',
    number: '07',
    category: 'Modeling & Optimization',
    title: '수소충전소 최적 입지 분석 R&E',
    tagline: '보로노이 다이어그램 기반 공간 최적화 연구',
    summary: '보로노이 다이어그램과 변형 기법을 활용해 수소충전소의 최적 배치 문제를 분석한 R&E 프로젝트입니다. 2025년 융합형 연구과제 성과발표회에서 최우수상, 교육부장관상을 수상했습니다.',
    proof: '계산기하와 최적화를 실제 인프라 문제에 적용',
    role: '공간 모델링, 알고리즘 구현, 분석 및 발표 자료 구성',
    period: '2025',
    tags: ['R&E', 'Voronoi Diagram', 'Optimization', 'Computational Geometry'],
    image: './assets/certificate-steam-ministry.jpg',
    imageTitle: '2025 융합형 연구과제 성과발표회 최우수상',
    links: [],
    details: [
      ['문제의식', '수소차 인프라 확대 상황에서 충전소를 어디에 배치해야 접근성과 효율성을 높일 수 있는지 분석하고자 했습니다.'],
      ['접근 방법', '보로노이 다이어그램과 변형된 공간 분할 기법을 활용해 후보 입지별 서비스 영역과 접근성을 분석했습니다.'],
      ['성과', '2025년 융합형 연구과제 성과발표회에서 우수 과제로 입상해 최우수상, 교육부장관상을 수상했습니다.'],
      ['포트폴리오에서의 의미', 'AI만 강조하면 기초가 약해 보일 수 있기 때문에, 계산기하와 최적화 기반의 연구 경험으로 수학적 모델링 역량을 함께 보여줍니다.']
    ]
  },
  {
    slug: 'friction-simulation',
    number: '08',
    category: 'Modeling & Optimization',
    title: '마찰보상 체험 웹',
    tagline: '정지마찰과 운동마찰 차이를 시뮬레이션하는 웹 프로젝트',
    summary: '마찰보상 적용 전후의 위치 오차를 비교할 수 있는 교육용 시뮬레이션 웹 프로젝트입니다. 목표 각도, 제어 강도, 마찰 계수 등을 조절하고 실시간 그래프로 비교합니다.',
    proof: '물리 개념을 코드와 시각화로 구현',
    role: '시뮬레이션 로직, UI, 그래프 구현',
    period: 'GitHub project',
    tags: ['JavaScript', 'Simulation', 'Physics', 'Graph'],
    links: [['GitHub', 'https://github.com/gmb9817/science_day']],
    details: [
      ['핵심 아이디어', '정지마찰과 운동마찰의 차이를 조절하고, 마찰보상 ON/OFF에 따른 목표 위치, 실제 위치, 오차를 비교할 수 있도록 구성했습니다.'],
      ['구현 요소', '목표 각도, 제어 강도, 정지마찰, 운동마찰, 기초/비교/심화 모드, 실시간 그래프, 속도·위치 의존 마찰 옵션 등을 다루었습니다.'],
      ['의미', '물리 개념을 수식과 시뮬레이션으로 옮긴 프로젝트입니다. 기초 개념을 코드로 구현하고 설명하는 능력을 보여줍니다.']
    ]
  },
  {
    slug: 'cp-template',
    number: '09',
    category: 'Algorithmic Foundation',
    title: 'Competitive Programming Template',
    tagline: '알고리즘 대회용 템플릿과 풀이 인프라 정리',
    summary: '대회 환경에서 반복적으로 사용하는 템플릿과 코드 조각을 정리한 저장소입니다. 수상 이력을 뒷받침하는 꾸준한 문제 해결 기반을 보여주는 보조 프로젝트입니다.',
    proof: '알고리즘 훈련을 도구화한 기반 프로젝트',
    role: '템플릿 정리 및 대회 환경 구성',
    period: 'GitHub project',
    tags: ['Competitive Programming', 'Template', 'Algorithms', 'BOJ'],
    links: [['GitHub', 'https://github.com/gmb9817/cp_template']],
    details: [
      ['목적', '대회에서 반복적으로 필요한 기본 구조와 코드 조각을 정리해 문제 풀이 속도와 안정성을 높이기 위한 프로젝트입니다.'],
      ['의미', '알고리즘 대회 경험이 단발성 수상이 아니라 꾸준한 훈련과 도구화로 이어졌다는 점을 보여줍니다.'],
      ['연결성', 'APIO, KOI, solved.ac 프로필, 출제·검수 경험과 함께 알고리즘 기반을 보여주는 보조 프로젝트로 배치했습니다.']
    ]
  }
];

const EVIDENCE = [
  {
    id: 'vibe-coding-2026',
    title: '2026 바이브코딩 앱 제작 챌린지 · 우수상',
    caption: '강원정보문화산업진흥원장상 · 2026년 10월 31일',
    image: './assets/certificate-vibe-coding-2026.webp',
    alt: '2026 바이브코딩 앱 제작 챌린지 우수상 상장'
  },
  {
    id: 'koi-2026-overall',
    title: '한국정보올림피아드 2026 · 전체부문 동상',
    caption: '제43회 한국정보올림피아드 1차대회 고등부 전체부문 · 2026년 5월 26일',
    image: './assets/certificate-koi-2026-overall-crop.webp',
    alt: '제43회 한국정보올림피아드 1차대회 고등부 전체부문 동상 상장 발췌'
  },
  {
    id: 'koi-2026-general',
    title: '한국정보올림피아드 2026 · 일반고부문 동상',
    caption: '제43회 한국정보올림피아드 1차대회 고등부 일반고부문 · 2026년 5월 26일',
    image: './assets/certificate-koi-2026-general-crop.webp',
    alt: '제43회 한국정보올림피아드 1차대회 고등부 일반고부문 동상 상장 발췌'
  },
  {
    id: 'steam',
    title: '교육부장관상 · 융합형 연구과제 성과발표회',
    caption: '수소충전소 최적 입지 분석 R&E 성과 증빙입니다.',
    image: './assets/certificate-steam-ministry.jpg',
    alt: '2025 융합형 연구과제 성과발표회 최우수상 교육부장관상'
  },
  {
    id: 'ai-hackathon',
    title: '과학관-지역연계 AI 해커톤',
    caption: 'AI를 과학문화와 지역 문제에 적용한 활동 증빙입니다.',
    image: './assets/certificate-ai-hackathon.jpg',
    alt: '2025 과학관-지역연계 AI 해커톤 참가 증명서'
  },
  {
    id: 'kaist',
    title: 'KAIST 총장상 · 연구성과 발표',
    caption: '과학영재교육원 사사과정 연구성과 발표대회 우수상 증빙입니다.',
    image: './assets/certificate-kaist-research.jpg',
    alt: 'KAIST 총장상 연구성과 발표대회 증빙'
  },
  {
    id: 'koi-2025',
    title: '한국정보올림피아드 2025',
    caption: '고등부 1차 동상 및 2차 장려상 관련 증빙 일부입니다.',
    image: './assets/certificate-koi-2025-crop.jpg',
    alt: '한국정보올림피아드 2025 수상 증빙 일부'
  },
  {
    id: 'koi-2024',
    title: '한국정보올림피아드 2024',
    caption: '중등부 1차 은상 및 2차 동상 관련 증빙 일부입니다.',
    image: './assets/certificate-koi-2024-crop.jpg',
    alt: '한국정보올림피아드 2024 수상 증빙 일부'
  },
  {
    id: 'koi-2023',
    title: '한국정보올림피아드 2023',
    caption: '중등부 1차 동상 및 2차 장려상 관련 증빙 일부입니다.',
    image: './assets/certificate-koi-2023-crop.jpg',
    alt: '한국정보올림피아드 2023 수상 증빙 일부'
  },
  {
    id: 'security',
    title: '건양대학교 정보보호영재교육원',
    caption: '중등심화 과정 수료 및 우수상 증빙입니다.',
    image: './assets/certificate-security-gifted.jpg',
    alt: '건양대학교 정보보호영재교육원 수료 및 우수상 증빙'
  },
  {
    id: 'hansung',
    title: '한성 노벨 영·수재 장학생',
    caption: '제13기 장학생 선발 증빙입니다.',
    image: './assets/certificate-hansung-scholarship.jpg',
    alt: '한성 노벨 영수재 장학증서'
  }
];

const PROJECT_MAP = Object.fromEntries(PROJECTS.map((project) => [project.slug, project]));
const GROUPS = {
  All: '전체',
  'AI & Research': 'AI 연구',
  'Systems & Foundations': '시스템',
  'Modeling & Optimization': '모델링',
  'Algorithmic Foundation': '알고리즘'
};
let selectedGroup = 'All';

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

const contests = [
  ['2025.03.22', 'DJMJ 포에버컵', '출제', '7문제 출제 · 백준 중학교 최초 프로그래밍 대회'],
  ['2025.07.27', '제2회 아니메컵', '출제 및 검수', '출제 1문제 · 검수 2문제'],
  ['2025.12.25', '제1회 코더즈 코딩페어', '출제', '4문제 출제'],
  ['2026.05.04', '명지대학교 프로그래밍 경진대회', '검수', '11문제 검수']
];

const timeline = [
  ['고등학교 2학년 · 2026', [
    ['APIO Official Participant', '국내 13위, 아시아 109위 / 1,043명'],
    ['제8회 한국코드페어 SW공모전', '고등부 본선 진출 · 유틸팬클럽 팀', 'https://kcf.or.kr/84/?bmode=view&idx=172877153'],
    ['2026 바이브코딩 앱 제작 챌린지', '우수상 · 강원정보문화산업진흥원장상'],
    ['제43회 한국정보올림피아드 1차', '고등부 전체부문 동상 · 일반고부문 동상'],
    ['제13기 한성 노벨 영·수재 장학생', '장학생 선발']
  ]],
  ['고등학교 1학년 · 2025', [
    ['제42회 한국정보올림피아드 1차', '고등부 일반고부문 동상'],
    ['제42회 한국정보올림피아드 2차', '고등부 전체부문 장려상'],
    ['국제정보올림피아드 연습생 선발', '대표 선발 과정 참여'],
    ['한국수학올림피아드 오일러', '동상 수상'],
    ['국민대학교 알고리즘대회', '장려상 수상'],
    ['2025 융합형 연구과제 성과발표회', 'STEAM 클럽 최우수상 · 교육부장관상']
  ]],
  ['중학교 3학년 · 2024', [
    ['제41회 한국정보올림피아드 1차', '중등부 전체부문 은상'],
    ['제41회 한국정보올림피아드 2차', '중등부 동상'],
    ['건양대학교 정보보호영재교육원', '중등심화 과정 수료 및 우수상'],
    ['정보보호영재교육원 경진대회', '개인전 노력상']
  ]],
  ['중학교 2학년 · 2023', [
    ['제40회 한국정보올림피아드 1차', '중등부 전체부문 동상'],
    ['제40회 한국정보올림피아드 2차', '중등부 장려상'],
    ['공주대학교 과학영재교육원', '중등부 수학반 사사과정 연구상'],
    ['대학부설 과학영재교육원 사사과정 연구성과 발표대회', '우수상 · 한국과학기술원 총장상']
  ]]
];

const NOTES = {
  honors: ['수상 및 선발', 'APIO, 한국정보올림피아드, 연구 대회와 장학 이력', renderHonors],
  setting: ['문제 출제와 검수', '프로그래밍 대회 4회 · 12문제 출제, 13문제 검수', renderSetting],
  ai: ['AI 연구', 'LLM 강건성 평가, AI 수학 실습과 해커톤', renderAi],
  foundations: ['알고리즘과 시스템', '대회 알고리즘, 언어 구현, 데이터베이스와 수학적 모델링', renderFoundations]
};

function section(title, content) {
  return html`<section class="detail-section"><h2>${escapeHtml(title)}</h2>${content}</section>`;
}

function row(href, title, subtitle, label = '') {
  return html`
    <a class="entry" href="${escapeHtml(href)}">
      ${label ? `<span class="entry-label">${escapeHtml(label)}</span>` : ''}
      <span class="entry-text">
        <strong>${escapeHtml(title)}</strong>
        <span>${escapeHtml(subtitle)}</span>
      </span>
      <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>
    </a>`;
}

function renderAbout() {
  return html`
    <div class="profile">
      <div class="avatar" aria-hidden="true"><svg class="icon"><use href="#i-person"/></svg></div>
      <div>
        <h2>장우진</h2>
        <p>대전대신고등학교 · Jang Woojin</p>
        <div class="links">
          ${externalLink('GitHub', 'https://github.com/gmb9817')}
          ${externalLink('solved.ac', 'https://solved.ac/ko/u/utilfanclub')}
        </div>
      </div>
    </div>
    ${section('자기소개', html`
      <div class="intro">
        <p>쓸모있는 사람이 되고 싶어 공부하는 사람입니다. 다양한 분야에서 많이 배우려고 노력해요.</p>
      </div>`)}
    ${section('경험', html`
      <div class="entries">
        ${row('#/honors', '아시아·태평양 정보올림피아드 (APIO)', '공식 참가자 · 국내 13위, 아시아 109위 / 1,043명', '2026')}
        ${row('#/setting', '프로그래밍 대회 출제 및 검수', '12문제 출제 · 13문제 검수', '2025 – 2026')}
        ${row('#/work/llm-robustness', 'LLM 강건성 평가 연구', 'Jacobian SVD와 GCG를 결합한 최적화 실험', '2025')}
        ${row('#/work/hydrogen', '수소충전소 최적 입지 분석 R&E', '융합형 연구과제 성과발표회 최우수상 · 교육부장관상', '2025')}
      </div>`)}
  `;
}

function projectRow(project) {
  return row(`#/work/${project.slug}`, project.title, project.tagline, GROUPS[project.category]);
}

function projectList() {
  return PROJECTS.filter(p => selectedGroup === 'All' || p.category === selectedGroup)
    .map(projectRow).join('');
}

function renderProjects() {
  return html`
    <div class="filters" role="group" aria-label="프로젝트 분야">
      ${Object.entries(GROUPS).map(([key, name]) => html`
        <button type="button" data-filter="${escapeHtml(key)}" aria-pressed="${key === selectedGroup}">${name}</button>
      `).join('')}
    </div>
    <div class="entries ruled" id="project-list" aria-live="polite">${projectList()}</div>`;
}

function renderNotes() {
  return html`<div class="entries ruled">
    ${Object.entries(NOTES).map(([key, [title, summary]]) => row('#/' + key, title, summary)).join('')}
  </div>`;
}

function externalLink(label, url) {
  return html`<a class="external" href="${escapeHtml(url)}" target="_blank" rel="noreferrer">${escapeHtml(label)}<span aria-hidden="true">↗</span></a>`;
}

function evidenceGallery(items) {
  return section('증빙 자료', html`<div class="gallery">
    ${items.map(item => html`
      <button type="button" data-evidence="${item.id}" aria-haspopup="dialog">
        <img loading="lazy" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.alt)}">
        <span>${escapeHtml(item.title)}</span>
      </button>`).join('')}
  </div>`);
}

function results(project) {
  if (!project.results) return '';
  return html`<div class="results">
    ${project.results.map(([value, label]) => html`
      <div><strong>${escapeHtml(value)}</strong><span>${escapeHtml(label)}</span></div>`).join('')}
  </div>`;
}

function projectOverview(project) {
  return html`
    <p class="description">${escapeHtml(project.summary)}</p>
    ${results(project)}
    ${project.links.length ? html`<div class="links">${project.links.map(([label, url]) => externalLink(label, url)).join('')}</div>` : ''}`;
}

function renderProjectDetail(project) {
  const evidence = EVIDENCE.filter(item => item.image === project.image);
  return html`
    <div class="overview">
      <p class="subtitle">${escapeHtml(project.tagline)}</p>
      ${projectOverview(project)}
    </div>
    ${section('프로젝트 정보', html`
      <dl class="facts">
        <div><dt>분야</dt><dd>${escapeHtml(project.category)}</dd></div>
        ${project.period === 'GitHub project' ? '' : `<div><dt>기간</dt><dd>${escapeHtml(project.period)}</dd></div>`}
        <div><dt>역할</dt><dd>${escapeHtml(project.role)}</dd></div>
        <div><dt>주요 기술</dt><dd>${project.tags.map(escapeHtml).join(' · ')}</dd></div>
      </dl>`)}
    ${project.details.map(([title, body]) => section(title, `<p class="description">${escapeHtml(body)}</p>`)).join('')}
    ${evidence.length ? evidenceGallery(evidence) : ''}`;
}

function renderHonors() {
  return timeline.map(([year, awards]) => section(year, html`
    <div class="records">
      ${awards.map(([title, result, source]) => html`
        <div>
          <strong>${escapeHtml(title)}</strong>
          <span>${escapeHtml(result)}${source ? ` · ${externalLink('공식 발표', source)}` : ''}</span>
        </div>`).join('')}
    </div>`)).join('') + evidenceGallery(EVIDENCE);
}

function renderSetting() {
  return html`
    <div class="overview"><p class="description">프로그래밍 대회 4회에 참여해 12문제를 출제하고 13문제를 검수했습니다.</p></div>
    ${section('대회 이력', html`<div class="records">
      ${contests.map(([date, name, role, scope]) => html`
        <div><strong>${escapeHtml(name)} · ${escapeHtml(role)}</strong>
          <span>${escapeHtml(date)} · ${escapeHtml(scope)}</span></div>`).join('')}
    </div>`)}`;
}

function renderAi() {
  const llm = PROJECT_MAP['llm-robustness'];
  return html`
    ${section(llm.title, projectOverview(llm))}
    ${section('연구 방법', html`<p class="description">GCG, Spectral, Hybrid 세 방법의 평균 손실과 분산, 성공률을 비교했습니다. Spectral 방법만 사용하면 결과가 불안정해져, GCG의 손실이 줄어들지 않을 때만 Jacobian SVD로 구한 방향을 사용했습니다.</p>`)}
    ${section('연구와 실습', PROJECTS.filter(p => p.category === llm.category).map(projectRow).join(''))}
    ${evidenceGallery(EVIDENCE.filter(item => ['ai-hackathon', 'steam', 'kaist'].includes(item.id)))}`;
}

function renderFoundations() {
  const topics = [
    ['알고리즘', '한국정보올림피아드와 APIO를 준비하며 자주 쓰는 풀이와 코드 조각을 정리했습니다.', ['cp-template']],
    ['시스템 구현', '컴파일러와 인터프리터를 만들며 파싱부터 코드 실행까지 구현했습니다. Discord의 채널과 메시지를 테이블과 행으로 사용하는 데이터베이스도 실험했습니다.', ['matlang', 'starscript', 'dbcord']],
    ['수학적 모델링', '선형대수로 모델의 변화를 분석하고, 계산기하와 물리 시뮬레이션으로 입지와 마찰 문제를 다뤘습니다.', ['llm-robustness', 'hydrogen', 'friction-simulation', 'ai-math']]
  ];
  return topics.map(([title, body, slugs]) => section(title, html`
    <p class="description">${escapeHtml(body)}</p>
    ${slugs.map(slug => projectRow(PROJECT_MAP[slug])).join('')}`)).join('')
    + section('문제 설계와 검증', row('#/setting', '문제 출제와 검수', '정해 검증, 반례 탐색, 테스트 데이터 설계'));
}

const PAGES = {
  about: ['소개', renderAbout],
  projects: ['프로젝트', renderProjects],
  notes: ['기록', renderNotes]
};

function currentPage() {
  // Preserve the original portfolio's #/work/... and topic URLs.
  const [route, slug] = location.hash.replace(/^#\/?/, '').split('/');
  if ((route === 'work' || route === 'projects') && Object.hasOwn(PROJECT_MAP, slug)) {
    const project = PROJECT_MAP[slug];
    return { tab: 'projects', title: project.title, content: renderProjectDetail(project) };
  }
  if (Object.hasOwn(NOTES, route)) {
    const [title, , renderNote] = NOTES[route];
    return { tab: 'notes', title, content: renderNote() };
  }
  const tab = route === 'work' ? 'projects' : Object.hasOwn(PAGES, route) ? route : 'about';
  const [title, renderPage] = PAGES[tab];
  return { tab, title, content: renderPage() };
}

function render(moveFocus = false) {
  if (lightbox.open) lightbox.close();
  const { tab, title, content } = currentPage();
  const parent = PAGES[tab][0];
  const back = title === parent ? '' : `<a class="back" href="#${tab}">← ${parent}</a>`;
  view.innerHTML = html`
    <header class="page-heading">${back}<h1 tabindex="-1">${escapeHtml(title)}</h1></header>
    ${content}`;
  navLinks.forEach(link => {
    if (link.dataset.route === tab) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.title = `${title} · 장우진 Portfolio`;
  window.scrollTo(0, 0);
  if (moveFocus) view.querySelector('h1').focus({ preventScroll: true });
}

view.addEventListener('click', event => {
  const filter = event.target.closest('[data-filter]');
  if (filter) {
    selectedGroup = filter.dataset.filter;
    view.querySelectorAll('[data-filter]').forEach(button => {
      button.setAttribute('aria-pressed', String(button === filter));
    });
    document.querySelector('#project-list').innerHTML = projectList();
    return;
  }

  const thumbnail = event.target.closest('[data-evidence]');
  if (!thumbnail) return;
  const item = EVIDENCE.find(entry => entry.id === thumbnail.dataset.evidence);
  lightboxImage.src = item.image;
  lightboxImage.alt = item.alt;
  lightboxTitle.textContent = item.title;
  lightboxCaption.textContent = item.caption;
  lightbox.showModal();
});

lightbox.querySelector('button').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener('close', () => lightboxImage.removeAttribute('src'));

document.querySelector('#skip').addEventListener('click', event => {
  event.preventDefault();
  document.querySelector('#main').focus();
});
window.addEventListener('hashchange', () => render(true));
render();
