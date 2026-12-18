// Site-wide profile data. Draft copy from legacy/_config.yml — to be rewritten by the owner.

export const profile = {
  name: '길근오',
  role: 'AI Engineer',
  headline: '안정적으로 돌아가는 백엔드를 만듭니다.',
  intro:
    '백엔드부터 프론트엔드까지 구현하고 실제 운영한 경험이 있습니다. 현재는 AI 코딩 도구들을 활용해 개발 생산성을 높이는 방법을 연구하고 있습니다.',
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
    description: 'API 설계부터 DB 모델링, 인증, 배포까지. Spring Boot / Node.js 기반.',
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
    role: 'Backend Developer',
    period: '2022.09 ~ 2025.11',
    description: 'Virtual Office(메타버스 오피스), Ais Gateway(선박 데이터 처리) 백엔드',
  },
  {
    company: 'Programmers Devcourse',
    role: 'Backend 과정 수료',
    period: '2022.03 ~ 2022.08',
    description: 'Spring, JPA, Spring Security, TDD, 코드 리뷰',
  },
  {
    company: 'Nextlab',
    role: 'Python Backend & Deep Learning Engineer',
    period: '2018.12 ~ 2021.11',
    description: '세무 자동화 서비스(AWS Lambda), 중고차 시세 조회 서비스(Django)',
  },
  {
    company: '서울대학교 대학원',
    role: '항공우주공학 석사',
    period: '2015.09 ~ 2018.08',
    description: '',
  },
];

export const skills = [
  { group: 'Backend', items: ['Java', 'Spring Boot', 'Spring Security', 'JPA', 'MyBatis', 'TypeScript', 'Node.js'] },
  { group: 'Data', items: ['MySQL', 'Redis', 'DynamoDB'] },
  { group: 'Frontend', items: ['Vue.js', 'TypeScript'] },
  { group: 'DevOps', items: ['Docker', 'AWS', 'GitHub Actions', 'Jenkins', 'Prometheus', 'Grafana'] },
];
