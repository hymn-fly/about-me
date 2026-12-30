// Site-wide profile data. Draft copy from legacy/_config.yml — to be rewritten by the owner.

export const profile = {
  name: '길근오',
  role: 'AI Engineer',
  headline: '코드가 아닌 실제 문제를 해결하는 제품을 만듭니다.',
  intro:
    '백엔드, 프론트엔드 구현 및 운영 경험 보유, AI를 활용하여 제조업의 문제를 푸는 것에 관심이 많습니다.',
  email: 'rlfrmsdh1@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/hymn-fly' },
    { label: 'Blog', href: 'https://hymn-fly.github.io/blogs' },
    // { label: 'Notion', href: 'https://geuno.notion.site/112374c6e10b486cb9659c427e7235a2' },
  ],
};

export const services = [
  {
    title: '웹 서비스 백엔드 개발',
    description: 'API 설계부터 DB 모델링, 인증, 배포까지. Spring Boot / Node.js / Python 기반.',
  },
  {
    title: '어드민 · 내부 도구',
    description: '운영자가 바로 쓸 수 있는 관리자 페이지 (Vue.js + TypeScript).',
  },
  {
    title: '성능 개선 · 인프라 정리',
    description: '느린 쿼리 개선, 모니터링 구축, CI/CD 파이프라인 정리.',
  },
];

export const career = [
  {
    company: 'LG U+',
    role: 'Back-End / AI Engineer',
    period: '2022.09 ~ 2025.11',
    description: [],
  },
  {
    company: 'Programmers Devcourse',
    role: 'Backend 과정 수료',
    period: '2022.03 ~ 2022.08',
    description: [],
  },
  {
    company: 'Nextlab',
    role: 'Python Backend & Deep Learning Engineer(전문연구요원)',
    period: '2018.12 ~ 2021.11',
    description: [],
  },
  {
    company: '서울대학교 대학원',
    role: '항공우주공학 석사',
    period: '2015.09 ~ 2018.08',
    description: [],
  },
];

export const skills = [
  { group: 'Languages', items: ['Java(Advanced)', `Kotlin`, 'TypeScript', 'Python(Advanced)'] },
  { group: 'Frameworks', items: ['Vue.js', 'SpringBoot', 'FastAPI'] },
  { group: 'Data', items: ['MySQL', 'Redis', 'MongoDB'] },
  { group: 'AI/ML', items: ['PyTorch', 'TensorFlow', 'OpenCV', 'LangGraph'] },
  { group: 'DevOps', items: ['Docker', 'AWS', 'GitHub Action', 'Jenkins'] },
];
