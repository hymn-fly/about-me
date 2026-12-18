---
title: Virtual Office
summary: 사무실 직원을 위한 메타버스 오피스. 로그인 서버, 어드민, CI/CD를 혼자 맡았습니다.
period: 2023.01 ~ 2024.06
role: 웹 백엔드 단독 개발 (PM 커뮤니케이션 포함)
company: LG U+
areas: [백엔드, 프론트엔드]
tags: [Spring Boot, JWT, Vue.js, TypeScript, GitHub Actions, Jenkins]
order: 1
confidential: true
gallery:
  - src: ../../assets/work/virtual-office/screen-1.png
    caption: 로그인 화면 (임시 이미지)
  - src: ../../assets/work/virtual-office/screen-2.png
    caption: 어드민 사용자 관리 (임시 이미지)
  - src: ../../assets/work/virtual-office/screen-3.png
    caption: 배포 파이프라인 (임시 이미지)
---

> 초안입니다. 레거시 이력서 내용을 바탕으로 구조만 잡아 두었고, 세부 내용은 직접 채워 주세요.

## 문제

Unity로 만든 메타버스 오피스 클라이언트에 맞는 웹 백엔드가 필요했습니다. 웹 백엔드 개발자는 저 한 명이었고, 기획(PM)과 직접 소통하며 범위를 정해야 했습니다.

## 무엇을 만들었나

- **로그인 서버** (Spring Boot): 계정 인증, 토큰 발급
- **어드민 페이지** (Vue.js + TypeScript): 운영자가 사용자와 공간을 관리
- **CI/CD**: GitHub Actions + Jenkins로 빌드·배포 자동화

## 설계 결정

### 중복 로그인 처리

<!-- 같은 계정으로 여러 기기에서 접속할 때 어떤 정책을 택했고 왜 그렇게 했는지 -->

### JWT 액세스 토큰 + 리프레시 토큰

<!-- 토큰 만료 시간, 리프레시 토큰 저장 위치, 탈취 대응 -->

### 패키지 구조와 리팩터링

<!-- 코드 아키텍처와 패키지 계층을 어떻게 정리했는지 -->

## 고쳐야 했던 문제

<!-- 기억에 남는 버그와 해결 과정 -->

## 배포

<!-- GitHub Actions → Jenkins 흐름, 환경 분리 -->

## 다음 단계

<!-- 이후 개선하고 싶은 점 -->
