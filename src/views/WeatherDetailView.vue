<script setup>
import { computed, onMounted, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import ActivityRecommendation from '../components/weather/ActivityRecommendation.vue'
import { fetchWeatherByCity, getWeatherErrorMessage, weatherCityList } from '../services/weatherApi'
import { useActivityStore } from '../stores/activityStore'
import { useConfigStore } from '../stores/configStore'

const route = useRoute()
const activityStore = useActivityStore()
const configStore = useConfigStore()

const selectedCityInfo = ref(null)
const loading = ref(true)
const error = ref('')
const activityOptions = ['산책', '러닝', '자전거']
const selectedActivity = computed({
  get: () => activityStore.selectedActivity,
  set: (activity) => activityStore.setActivity(activity),
})

onMounted(async () => {
  const city = weatherCityList.find((item) => item.id === route.params.cityId)

  if (!city) {
    error.value = '도시 정보를 찾을 수 없습니다.'
    loading.value = false
    return
  }

  try {
    selectedCityInfo.value = await fetchWeatherByCity(city)
  } catch (requestError) {
    error.value = getWeatherErrorMessage(requestError)
  } finally {
    loading.value = false
  }
})

const displayTemperature = computed(() => {
  if (!selectedCityInfo.value) {
    return null
  }

  const celsius = selectedCityInfo.value.temp
  return configStore.unit === 'celsius' ? celsius : Math.round((celsius * 9) / 5 + 32)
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

  if (city.aqi === 3) score -= 10
  if (city.aqi === 4) score -= 25
  if (city.aqi === 5) score -= 35

  if (city.uvIndex >= 8) {
    if (selectedActivity.value === '산책') score -= 15
    if (selectedActivity.value === '러닝') score -= 10
    if (selectedActivity.value === '자전거') score -= 15
  } else if (city.uvIndex >= 6) {
    score -= 5
  }

  return Math.max(0, Math.min(100, score))
})
</script>

<template>
  <div class="detail-view">
    <RouterLink class="back-link" to="/">← 메인 대시보드</RouterLink>

    <p v-if="loading" class="loading-message">실제 도시 날씨를 불러오는 중입니다.</p>

    <section v-else-if="error" class="missing-city">
      <p class="eyebrow">WEATHER ERROR</p>
      <h1>날씨 정보를 표시할 수 없습니다.</h1>
      <p>{{ error }}</p>
      <RouterLink to="/">날씨 목록으로 돌아가기</RouterLink>
    </section>

    <template v-else-if="selectedCityInfo">
      <header class="detail-heading">
        <div>
          <p class="eyebrow">WEATHER DETAIL</p>
          <h1>{{ selectedCityInfo.name }}</h1>
        </div>
        <span>{{ selectedCityInfo.description }}</span>
      </header>

      <dl class="weather-detail-list">
        <div>
          <dt>기온</dt>
          <dd>{{ displayTemperature }}{{ configStore.unitSymbol }}</dd>
        </div>
        <div>
          <dt>날씨</dt>
          <dd>{{ selectedCityInfo.description }}</dd>
        </div>
        <div>
          <dt>습도</dt>
          <dd>{{ selectedCityInfo.humidity }}%</dd>
        </div>
        <div>
          <dt>풍속</dt>
          <dd>{{ selectedCityInfo.wind }}m/s</dd>
        </div>
        <div>
          <dt>위도</dt>
          <dd>{{ selectedCityInfo.coordinates.latitude }}</dd>
        </div>
        <div>
          <dt>경도</dt>
          <dd>{{ selectedCityInfo.coordinates.longitude }}</dd>
        </div>
        <div>
          <dt>대기질</dt>
          <dd>AQI {{ selectedCityInfo.aqi }}</dd>
        </div>
        <div>
          <dt>오늘 최대 UV</dt>
          <dd>{{ selectedCityInfo.uvIndex }}</dd>
        </div>
      </dl>

      <fieldset class="activity-picker">
        <legend>현재 선택 활동 · {{ activityStore.activityLabel }}</legend>
        <label v-for="activity in activityOptions" :key="activity">
          <input v-model="selectedActivity" type="radio" :value="activity" />
          <span>{{ activity }}</span>
        </label>
      </fieldset>

      <ActivityRecommendation
        :selected-activity="selectedActivity"
        :selected-city-info="selectedCityInfo"
        :activity-score="activityScore"
      />
    </template>
  </div>
</template>

<style scoped>
.detail-view {
  --ink: #132a2e;
  --muted: #66777a;
  --line: #dce7e5;
  --mint: #dff5ec;
  --green: #176b5b;
  width: min(820px, calc(100% - 2rem));
  margin: 0 auto;
  padding: 3rem 0 5rem;
  color: var(--ink);
}

.back-link,
.missing-city a {
  display: inline-block;
  margin-bottom: 2rem;
  color: var(--green);
  font-weight: 750;
  text-decoration: none;
}

.loading-message {
  padding: 3rem;
  color: var(--muted);
  text-align: center;
  background: #ffffff;
  border: 1px solid var(--line);
  border-radius: 1.25rem;
}

.detail-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 2rem;
}

.eyebrow {
  margin-bottom: 0.45rem;
  color: var(--green);
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.16em;
}

h1 {
  font-size: clamp(2.4rem, 8vw, 4.5rem);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.055em;
}

.detail-heading > span {
  padding: 0.55rem 0.85rem;
  font-weight: 750;
  background: var(--mint);
  border-radius: 999px;
}

.weather-detail-list {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.weather-detail-list div {
  padding: 1rem;
  background: #ffffff;
  border: 1px solid var(--line);
  border-radius: 0.85rem;
}

.weather-detail-list dt {
  margin-bottom: 0.3rem;
  color: var(--muted);
  font-size: 0.78rem;
}

.weather-detail-list dd {
  margin: 0;
  font-size: 1.15rem;
  font-weight: 800;
}

.activity-picker {
  display: flex;
  gap: 0.6rem;
  margin: 0;
  padding: 1.25rem;
  background: #ffffff;
  border: 1px solid var(--line);
  border-radius: 1rem;
}

.activity-picker legend {
  padding: 0 0.4rem;
  color: var(--muted);
  font-size: 0.8rem;
  font-weight: 750;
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
  height: 2.8rem;
  place-items: center;
  font-weight: 750;
  background: #f7faf9;
  border: 1px solid var(--line);
  border-radius: 0.7rem;
}

.activity-picker input:checked + span {
  color: #ffffff;
  background: var(--green);
  border-color: var(--green);
}

.missing-city {
  padding: 3rem;
  background: #ffffff;
  border: 1px solid var(--line);
  border-radius: 1.25rem;
}

.missing-city p:not(.eyebrow) {
  margin: 1rem 0;
  color: var(--muted);
}

@media (max-width: 640px) {
  .weather-detail-list {
    grid-template-columns: repeat(2, 1fr);
  }

  .activity-picker {
    flex-direction: column;
  }
}
</style>
