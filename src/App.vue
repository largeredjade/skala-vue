<script setup>
import { computed, ref, watch, watchEffect } from 'vue'

const weatherList = ref([
  {
    id: 1,
    name: '서울',
    temp: 27,
    status: '맑음',
    humidity: 48,
    wind: 2.1,
  },
  {
    id: 2,
    name: '수원',
    temp: 23,
    status: '구름',
    humidity: 61,
    wind: 1.7,
  },
  {
    id: 3,
    name: '부산',
    temp: 21,
    status: '비',
    humidity: 82,
    wind: 4.3,
  },
])

const searchQuery = ref('')
const selectedCityInfo = ref(null)
const selectedActivity = ref('산책')
const activityChangeMessage = ref('산책 활동을 선택했습니다.')

function searchCity(event) {
  searchQuery.value = event.target.value
}

function selectCity(city) {
  selectedCityInfo.value = city
}

function showDetails(city) {
  window.alert(`도시: ${city.name}\n기온: ${city.temp}℃\n날씨 상태: ${city.status}`)
}

const filteredWeatherList = computed(() => {
  const keyword = searchQuery.value.trim()
  return weatherList.value.filter((city) => city.name.includes(keyword))
})

const activityScore = computed(() => {
  if (!selectedCityInfo.value) {
    return null
  }

  const city = selectedCityInfo.value
  let score = 100

  if (city.status === '비') {
    if (selectedActivity.value === '산책') score -= 35
    if (selectedActivity.value === '러닝') score -= 50
    if (selectedActivity.value === '자전거') score -= 60
  }

  if (city.temp >= 27) {
    if (selectedActivity.value === '산책') score -= 10
    if (selectedActivity.value === '러닝') score -= 20
    if (selectedActivity.value === '자전거') score -= 10
  }

  if (city.humidity >= 75) {
    if (selectedActivity.value === '산책') score -= 10
    if (selectedActivity.value === '러닝') score -= 20
    if (selectedActivity.value === '자전거') score -= 10
  }

  if (city.wind >= 4) {
    if (selectedActivity.value === '산책') score -= 5
    if (selectedActivity.value === '러닝') score -= 10
    if (selectedActivity.value === '자전거') score -= 30
  }

  return Math.max(0, Math.min(100, score))
})

watch(selectedCityInfo, (newCity, oldCity) => {
  if (newCity) {
    console.log('선택 도시 변경:', oldCity?.name ?? '없음', '→', newCity.name, newCity.status)
  }
})

watch(selectedActivity, (newActivity, oldActivity) => {
  activityChangeMessage.value = `${oldActivity}에서 ${newActivity}(으)로 활동을 변경했습니다.`
  console.log('선택 활동 변경:', oldActivity, '→', newActivity)
})

watchEffect(() => {
  console.log('현재 검색어:', searchQuery.value)
})
</script>

<template>
  <main class="weather-app">
    <section class="hero">
      <p class="eyebrow">WEATHER ACTIVITY</p>
      <h1>오늘, 밖으로 나가도 좋을까요?</h1>
      <p class="hero-description">
        도시별 날씨를 살펴보고 산책, 러닝, 자전거 활동 가능 여부를 확인해 보세요.
      </p>
    </section>

    <section class="control-panel" aria-label="날씨 검색 및 활동 선택">
      <label class="search-field" for="city-search">
        <span>도시 검색</span>
        <input
          id="city-search"
          type="search"
          placeholder="서울, 수원, 부산"
          :value="searchQuery"
          @input="searchCity"
        />
      </label>

      <fieldset class="activity-picker">
        <legend>원하는 야외활동</legend>
        <label>
          <input v-model="selectedActivity" type="radio" value="산책" />
          <span>산책</span>
        </label>
        <label>
          <input v-model="selectedActivity" type="radio" value="러닝" />
          <span>러닝</span>
        </label>
        <label>
          <input v-model="selectedActivity" type="radio" value="자전거" />
          <span>자전거</span>
        </label>
      </fieldset>
      <p class="activity-change-message">{{ activityChangeMessage }}</p>
    </section>

    <p class="status-bar" aria-live="polite">
      <template v-if="selectedCityInfo">
        {{ selectedCityInfo.name }}이 선택되었습니다. 현재 날씨는
        {{ selectedCityInfo.status }}입니다.
      </template>
      <template v-else>날씨 카드를 선택해 주세요.</template>
    </p>

    <section v-if="selectedCityInfo" class="score-panel" aria-live="polite">
      <div>
        <p class="score-label">{{ selectedCityInfo.name }} · {{ selectedActivity }} 적합도</p>
        <strong>{{ activityScore }}<span>점</span></strong>
      </div>
      <p v-if="activityScore >= 80">활동하기 좋은 조건이에요.</p>
      <p v-else-if="activityScore >= 60">날씨를 살피며 가볍게 활동하세요.</p>
      <p v-else>오늘은 실내 활동을 추천해요.</p>
    </section>

    <section class="weather-grid" aria-label="도시별 날씨">
      <article
        v-for="city in searchQuery.trim() ? filteredWeatherList : weatherList"
        :key="city.id"
        class="weather-card"
        @click="selectCity(city)"
      >
        <div class="card-heading">
          <div>
            <p class="city-label">CITY</p>
            <h2>{{ city.name }}</h2>
          </div>
          <span class="weather-status">{{ city.status }}</span>
        </div>

        <div class="temperature-row">
          <strong>{{ city.temp }}<span>℃</span></strong>
          <span v-if="city.temp >= 25" class="temperature-label hot">더움</span>
          <span v-else class="temperature-label cool">선선함</span>
        </div>

        <dl class="weather-details">
          <div>
            <dt>습도</dt>
            <dd>{{ city.humidity }}%</dd>
          </div>
          <div>
            <dt>바람</dt>
            <dd>{{ city.wind }}m/s</dd>
          </div>
        </dl>

        <div class="activity-guide">
          <p class="guide-title">{{ selectedActivity }} 안내</p>
          <p v-if="city.status === '비'" class="not-recommended">
            비가 내려 {{ selectedActivity }} 활동을 추천하지 않아요.
          </p>
          <p v-else-if="city.status === '맑음' || city.status === '구름'" class="available">
            현재 날씨에는 {{ selectedActivity }} 활동이 가능해요.
          </p>
          <p v-else>외출 전에 날씨를 다시 확인해 주세요.</p>
        </div>

        <button type="button" class="detail-button" @click.stop="showDetails(city)">
          상세보기
        </button>
      </article>
    </section>

    <p v-if="searchQuery.trim() && filteredWeatherList.length === 0" class="empty-message">
      검색 결과와 일치하는 도시가 없습니다.
    </p>
  </main>
</template>

<style scoped>
.weather-app {
  --ink: #132a2e;
  --muted: #66777a;
  --line: #dce7e5;
  --mint: #dff5ec;
  --green: #176b5b;
  width: min(1120px, calc(100% - 2rem));
  margin: 0 auto;
  padding: 4rem 0 5rem;
  color: var(--ink);
}

.hero {
  max-width: 720px;
  margin-bottom: 2.5rem;
}

.eyebrow,
.city-label {
  margin-bottom: 0.5rem;
  color: var(--green);
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.16em;
}

h1 {
  max-width: 650px;
  margin-bottom: 1rem;
  font-size: clamp(2.25rem, 7vw, 4.75rem);
  font-weight: 750;
  line-height: 1.05;
  letter-spacing: -0.055em;
}

.hero-description {
  color: var(--muted);
  font-size: 1.05rem;
}

.control-panel {
  display: grid;
  grid-template-columns: minmax(240px, 1fr) minmax(380px, 1.4fr);
  gap: 1.25rem;
  padding: 1.25rem;
  background: #ffffff;
  border: 1px solid var(--line);
  border-radius: 1.25rem;
  box-shadow: 0 20px 50px rgb(28 68 61 / 8%);
}

.search-field > span,
.activity-picker legend {
  display: block;
  margin-bottom: 0.6rem;
  color: var(--muted);
  font-size: 0.8rem;
  font-weight: 700;
}

.search-field input {
  width: 100%;
  height: 3rem;
  padding: 0 0.9rem;
  color: var(--ink);
  background: #f7faf9;
  border: 1px solid var(--line);
  border-radius: 0.75rem;
  outline: none;
}

.search-field input:focus {
  border-color: #55a998;
  box-shadow: 0 0 0 3px rgb(85 169 152 / 15%);
}

.activity-picker {
  display: flex;
  align-items: end;
  gap: 0.6rem;
  margin: 0;
  padding: 0;
  border: 0;
}

.activity-picker legend {
  position: absolute;
}

.activity-picker label {
  flex: 1;
  cursor: pointer;
}

.activity-picker input {
  position: absolute;
  opacity: 0;
}

.activity-picker span {
  display: grid;
  height: 3rem;
  place-items: center;
  font-weight: 700;
  background: #f7faf9;
  border: 1px solid var(--line);
  border-radius: 0.75rem;
  transition: 160ms ease;
}

.activity-picker input:checked + span {
  color: #ffffff;
  background: var(--green);
  border-color: var(--green);
}

.activity-picker input:focus-visible + span {
  outline: 3px solid rgb(85 169 152 / 30%);
}

.activity-change-message {
  grid-column: 1 / -1;
  color: var(--muted);
  font-size: 0.82rem;
}

.status-bar {
  margin: 1.25rem 0;
  padding: 0.85rem 1rem;
  color: #315b53;
  font-weight: 650;
  background: var(--mint);
  border-radius: 0.8rem;
}

.score-panel {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.25rem;
  padding: 1.25rem 1.5rem;
  color: #ffffff;
  background: var(--green);
  border-radius: 1rem;
}

.score-label {
  margin-bottom: 0.2rem;
  font-size: 0.8rem;
  font-weight: 700;
  opacity: 0.78;
}

.score-panel strong {
  font-size: 2.4rem;
  font-weight: 800;
  line-height: 1;
}

.score-panel strong span {
  margin-left: 0.2rem;
  font-size: 0.9rem;
  font-weight: 650;
}

.score-panel > p {
  font-weight: 700;
  text-align: right;
}

.weather-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.weather-card {
  display: flex;
  min-height: 440px;
  padding: 1.5rem;
  flex-direction: column;
  background: #ffffff;
  border: 1px solid var(--line);
  border-radius: 1.25rem;
  box-shadow: 0 14px 40px rgb(28 68 61 / 6%);
  cursor: pointer;
  transition:
    transform 160ms ease,
    box-shadow 160ms ease;
}

.weather-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 45px rgb(28 68 61 / 12%);
}

.card-heading,
.temperature-row,
.weather-details,
.weather-details div {
  display: flex;
  align-items: center;
}

.card-heading,
.temperature-row {
  justify-content: space-between;
}

.card-heading h2 {
  font-size: 1.6rem;
  font-weight: 750;
}

.weather-status {
  padding: 0.4rem 0.7rem;
  font-size: 0.8rem;
  font-weight: 750;
  background: #eef5f3;
  border-radius: 999px;
}

.temperature-row {
  padding: 2.25rem 0;
}

.temperature-row strong {
  font-size: 3.5rem;
  font-weight: 750;
  line-height: 1;
  letter-spacing: -0.06em;
}

.temperature-row strong span {
  margin-left: 0.2rem;
  color: var(--muted);
  font-size: 1.2rem;
  font-weight: 600;
  letter-spacing: 0;
}

.temperature-label {
  padding: 0.35rem 0.65rem;
  font-size: 0.78rem;
  font-weight: 750;
  border-radius: 999px;
}

.temperature-label.hot {
  color: #a33a20;
  background: #fff0e8;
}

.temperature-label.cool {
  color: #176b87;
  background: #e6f7fb;
}

.weather-details {
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.weather-details div {
  flex: 1;
  justify-content: space-between;
  padding: 0.7rem;
  background: #f7faf9;
  border-radius: 0.65rem;
}

.weather-details dt {
  color: var(--muted);
  font-size: 0.78rem;
}

.weather-details dd {
  margin: 0;
  font-weight: 750;
}

.activity-guide {
  min-height: 98px;
  margin-bottom: 1rem;
  padding: 0.85rem;
  background: var(--mint);
  border-radius: 0.75rem;
}

.guide-title {
  margin-bottom: 0.25rem;
  font-size: 0.78rem;
  font-weight: 800;
}

.activity-guide p:last-child {
  color: #315b53;
  font-size: 0.88rem;
}

.activity-guide .not-recommended {
  color: #9f3a26;
}

.detail-button {
  width: 100%;
  margin-top: auto;
  padding: 0.75rem;
  color: var(--green);
  font-weight: 750;
  background: transparent;
  border: 1px solid #8cc9bd;
  border-radius: 0.75rem;
  cursor: pointer;
}

.detail-button:hover {
  background: #f0faf7;
}

.empty-message {
  padding: 3rem 1rem;
  color: var(--muted);
  text-align: center;
}

@media (max-width: 820px) {
  .weather-app {
    padding-top: 2.5rem;
  }

  .control-panel,
  .weather-grid {
    grid-template-columns: 1fr;
  }

  .activity-picker {
    padding-top: 1.8rem;
  }

  .weather-card {
    min-height: auto;
  }

  .score-panel {
    align-items: flex-start;
    flex-direction: column;
  }

  .score-panel > p {
    text-align: left;
  }
}

@media (max-width: 480px) {
  .weather-app {
    width: min(100% - 1.25rem, 1120px);
  }

  .activity-picker {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
