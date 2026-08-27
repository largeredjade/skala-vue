# Weather Activity

날씨 데이터를 기반으로 야외활동 적합도를 보여주는 Vue.js 학습 프로젝트

## 주요 기능

- OpenWeatherMap 실제 날씨와 대기질 조회
- 한글 도시 검색과 지역별 상세 페이지
- 산책, 러닝, 자전거 활동 선택 및 적합도 추천
- 섭씨·화씨 단위 전환
- 습도, 풍속, AQI, UV 정보 표시
- Pinia를 이용한 페이지 간 설정 공유

## 단원별 Customization

### Project Scaffolding

- Code Challenge: Vue 3와 Vite 기반 프로젝트 생성 과정을 확인
- Hands-on: Router와 Pinia를 포함한 프로젝트 구성 및 `src` 구조 확인
- 개인 Customization: About 화면에 Weather Activity 프로젝트 안내 문구 적용
- 주요 Vue 기능: Vite 개발 환경의 HMR 구성을 확인하기 위한 템플릿 문구 변경

### Vue Syntax

#### Code Challenge

- 일반 변수와 `ref`의 화면 반영 차이 및 보간법 표현식 확인
- `v-html`, `v-text`, `v-bind`, 조건부·반복 렌더링과 기타 주요 Directive 확인
- Inline/Method Handler, Event Object, `$event`, `.prevent`, `.stop` 확인
- `v-model`을 이용한 입력 요소 바인딩과 lazy/number/trim modifier 확인
- scoped style과 외부 CSS 적용 확인

#### Weather Mockup

- `v-for`와 `:key`를 통한 도시 카드 출력
- `v-if`를 이용한 기온 및 날씨 조건부 상태 표시
- `:value`와 `@input`을 이용한 한글 도시 검색
- 날씨 카드 click event로 선택 상태 표시
- `@click.stop`으로 상세보기 버튼의 이벤트 버블링 차단
- `v-model`을 이용한 야외활동 선택

#### Customization

- 도시별 humidity와 wind 데이터 추가
- 산책, 러닝, 자전거 선택 기능
- 비 또는 맑음·구름 상태에 따른 기본 야외활동 가능 여부 표시

### Composition API

#### Code Challenge

- `ref`와 `reactive`를 이용한 원시 값, 객체, 배열 상태 변경
- 일반 method와 `computed`의 실행 방식 및 caching 차이
- 단일 source와 multi-source `watch`
- 중첩 객체의 deep watch와 reactive 데이터 watch
- `watchEffect`의 반응형 의존성 자동 추적

#### Weather Composition

- `weatherList`와 `searchQuery`에서 파생되는 `filteredWeatherList`를 computed로 구현
- `selectedCityInfo`를 watch하여 선택 도시와 날씨 상태를 콘솔에 기록
- `searchQuery`를 watchEffect로 자동 추적하여 현재 검색어를 콘솔에 기록

#### Customization

- `selectedActivity`를 야외활동 선택 원본 상태로 유지
- 선택 도시의 기온, 상태, 습도, 바람과 활동 종류로 `activityScore` 계산
- 100점에서 비, 27℃ 이상 기온, 75% 이상 습도, 4m/s 이상 바람에 활동별 감점 적용
- 비에는 자전거와 러닝, 높은 기온·습도에는 러닝, 강한 바람에는 자전거를 더 크게 감점
- `selectedActivity` watcher로 활동 변경 메시지와 콘솔 기록 갱신

- computed를 사용한 이유: 검색 결과와 활동 점수는 원본 상태에서 계산되는 파생값이며, 의존 상태가 바뀔 때만 다시 계산하면 되기 때문입니다.
- watch를 사용한 이유: 도시나 활동 선택이 실제로 변경된 사건에 반응해 로그와 상태 메시지 같은 부수효과를 실행하기 위해서입니다.

### Vue Components

#### Code Challenge

- 마운트, 업데이트, 언마운트 시점의 Lifecycle Hook과 콘솔 로그
- `defineProps`와 `defineEmits`를 이용한 Parent → Child 데이터 및 Child → Parent event 전달
- Default Slot, Named Slot, Scoped Slot 사용

#### Weather Component

- `WeatherParent`: 날씨·검색·선택·활동 상태와 computed 및 watcher 소유
- `BaseDashboardCard`: 검색, 요약, 카드 목록을 받는 named/default slot 레이아웃
- `SearchBar`: 검색어 props를 표시하고 `update-query` event 전달
- `WeatherCard`: 도시와 선택 활동 props를 표시하고 `select-card`, `click-detail` event 전달

#### Customization

- `ActivityRecommendation` Component에 선택 도시, 활동, 활동 점수를 props로 전달
- 활동 추천은 사용자 입력 event가 없는 표시 전용이므로 불필요한 emits를 추가하지 않음

- Props 사용 위치: 검색어, 도시 날씨, 선택 활동, 추천 점수를 부모에서 각 표시 Component로 전달합니다.
- Emits 사용 위치: SearchBar와 WeatherCard의 사용자 입력·클릭을 상태 소유자인 WeatherParent에 알립니다.
- Slot 사용 위치: BaseDashboardCard에 검색 UI, 선택 요약, 날씨 카드 목록을 주입합니다.

### Vue Router

- `RouterLink` / `RouterView`: App Navigation과 route별 View 출력에 사용
- Lazy Loading: `src/router/index.js`에서 모든 View를 동적 import
- Catch-all Route: 정의되지 않은 URL을 `NotFoundView`로 연결
- Dynamic Route `/weather/:cityId`: route param으로 도시 상세 데이터 선택
- `router.push()` Programmatic Navigation: `WeatherHomeView`에서 상세보기 event를 동적 경로로 이동
- `WeatherDetailView`: 실제 API를 사용한 도시 날씨와 활동 추천 상세 화면
- `WeatherAboutView`: Weather Activity 서비스 소개와 메인 RouterLink 제공
- `ActivityGuideView` Customization: 산책, 러닝, 자전거가 민감한 날씨 조건 안내

### Pinia

#### Code Challenge

- counter Store의 `count` state, `doubleCount` getter, `increment` action
- `StoreCounter` Component에서 counter Store 상태와 기능 사용

#### Weather Store

- `configStore`에서 `unit` state, `unitSymbol` getter, `toggleUnit` action 관리
- Navigation Bar의 `UnitToggler`로 섭씨와 화씨 전환
- 메인과 상세 화면에서 섭씨 원본을 유지하고 computed로 ℃ / ℉ 표시값 계산

#### Customization

- `activityStore`에서 `selectedActivity`, `activityLabel`, `setActivity` 관리
- 메인과 상세 View에서 같은 산책, 러닝, 자전거 선택 상태 공유
- selectedActivity를 Store로 옮긴 이유: 메인과 상세 페이지에서 같은 활동 선택을 공유하기 위해 전역 상태로 관리합니다.

### Axios

#### Code Challenge

- Axios 설치 및 `async` / `await`, `try` / `catch`를 사용한 성공·실패 처리
- `AxiosWeatherExample`에서 OpenWeather Current Weather 응답 표시
- `AxiosJsonExample`에서 JSONPlaceholder 게시물 JSON 응답 표시

#### Weather Axios

- OpenWeather Current Weather API에서 도시명, 기온, 날씨 상태·설명, 습도, 풍속, 좌표 사용
- OpenWeather Air Pollution API의 `list[0].main.aqi` 값 사용
- Open-Meteo Forecast API의 당일 `daily.uv_index_max` 값 사용
- 실제 응답을 기존 날씨 카드 형태로 정규화하고 로딩·실패·성공 상태 표시
- 환경변수 `VITE_OPENWEATHER_API_KEY`를 사용하고 `.env.example`에 설정 예시 제공

#### Customization

- AQI 3·4·5 단계에서 활동 점수를 각각 10·25·35점 감점
- UV 6 이상에서 5점, UV 8 이상에서 활동에 따라 10~15점 감점
- 기존 비, 기온, 습도, 풍속 기준과 실제 AQI·UV 데이터를 야외활동 추천에 함께 반영

### UI Libraries

#### Code Challenge

- Element Plus `el-card`, `el-input`, `el-switch`, `el-button`을 이용한 사용자 Form과 ElMessage 검증
- `productQuantity`, `productRate` 상태와 `el-input-number` 사용
- ElMessageBox 확인창, ElMessage 알림, `el-progress` 동기화 진행률 구현

#### Weather UI

- Element Plus를 앱에 전역 등록하고 기본 CSS 적용
- 활동 선택을 `el-segmented`와 `el-select`로 교체하고 검색은 `:value + @input` 방식 유지
- 날씨 카드를 `el-card`, 날씨 상태를 `el-tag`, 상세보기를 `el-button`으로 표시
- 단위 전환과 API 재요청 버튼에 `el-button` 적용
- 활동 적합도를 `el-progress`, API 오류 안내를 ElMessage로 표시
- 기존 scoped CSS와 Element Plus 색상 변수를 조합해 Weather Dashboard 디자인 유지

### Vite Build & Deployment

- ESLint `eqeqeq` 규칙으로 느슨한 비교 오류를 확인하고 `===`로 수정
- ESLint `no-console`을 비활성화하여 환경변수 확인 로그 허용
- Prettier로 공백과 세미콜론이 흐트러진 practice 코드를 자동 정리
- staging·production mode별 `VITE_API_URL` 예제 구성
- `npm run build:staging`과 `npm run build`로 mode별 production build 확인
- Netlify build 결과물은 `dist`, 모든 SPA 경로는 `/index.html`로 rewrite하도록 설정

## 실행 방법

```sh
npm install
cp .env.example .env.local
npm run dev
```

- `.env.local`의 `VITE_OPENWEATHER_API_KEY`에 사용자가 발급받은 OpenWeatherMap Key를 설정합니다.
- 실제 API Key가 들어간 로컬 env 파일은 Git에 포함하지 않습니다.
- `VITE_API_URL`은 build mode 실습용이며 `.env.staging`, `.env.production`에 각각 구성되어 있습니다.

## Build

```sh
npm run build:staging
npm run build
```

- Vite build 결과는 Git에서 제외된 `dist`에 생성됩니다.
- 생성된 JavaScript와 CSS asset 파일명에는 content hash가 포함됩니다.

## Deployment

- Hosting 대상: Netlify
- Build command: `npm run build`
- Publish directory: `dist`
- `netlify.toml`의 SPA rewrite로 `/weather/:cityId` 직접 접근을 지원합니다.
- OpenWeatherMap Key는 저장소가 아닌 Netlify 환경변수로 설정해야 합니다.
