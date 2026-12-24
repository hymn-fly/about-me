// Site-wide profile data. Draft copy from legacy/_config.yml — to be rewritten by the owner.

export const profile = {
  name: '길근오',
  role: 'AI Engineer',
  headline: 'AI 가 단순히 만들어준 코드가 아닌 실제 구현 가능한 제품을 만듭니다.',
  intro:
    '백엔드, 프론트엔드를 직접 구현하고 실제 운영한 경험이 있습니다. 현재는 AI 코딩 도구들을 활용해 저만의 소프트웨어 팩토리를 만들고 있습니다.',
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
  { group: 'Backend', items: ['Java', 'Spring Boot', 'Spring Security', 'JPA', 'MyBatis', 'TypeScript', 'Node.js'] },
  { group: 'Data', items: ['MySQL', 'Redis', 'DynamoDB'] },
  { group: 'Frontend', items: ['Vue.js', 'TypeScript'] },
  { group: 'DevOps', items: ['Docker', 'AWS', 'GitHub Actions', 'Jenkins', 'Prometheus', 'Grafana'] },
];
