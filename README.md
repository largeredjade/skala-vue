# Weather Activity

날씨 데이터를 기반으로 야외활동 적합도를 보여주는 Vue.js 학습 프로젝트

## Getting Started with Vue.js

- Code Challenge: Vue 3와 Vite 기반 프로젝트 생성 과정을 확인
- Hands-on: Router와 Pinia를 포함한 프로젝트 구성 및 `src` 구조 확인
- 개인 Customization: About 화면에 Weather Activity 프로젝트 안내 문구 적용
- 주요 Vue 기능: Vite 개발 환경의 HMR 구성을 확인하기 위한 템플릿 문구 변경

## Vue Syntax

### Code Challenge

- 일반 변수와 `ref`의 화면 반영 차이 및 보간법 표현식 확인
- `v-html`, `v-text`, `v-bind`, 조건부·반복 렌더링과 기타 주요 Directive 확인
- Inline/Method Handler, Event Object, `$event`, `.prevent`, `.stop` 확인
- `v-model`을 이용한 입력 요소 바인딩과 lazy/number/trim modifier 확인
- scoped style과 외부 CSS 적용 확인

### Weather Mockup

- `v-for`와 `:key`를 통한 도시 카드 출력
- `v-if`를 이용한 기온 및 날씨 조건부 상태 표시
- `:value`와 `@input`을 이용한 한글 도시 검색
- 날씨 카드 click event로 선택 상태 표시
- `@click.stop`으로 상세보기 버튼의 이벤트 버블링 차단
- `v-model`을 이용한 야외활동 선택

### Customization

- 도시별 humidity와 wind 데이터 추가
- 산책, 러닝, 자전거 선택 기능
- 비 또는 맑음·구름 상태에 따른 기본 야외활동 가능 여부 표시
