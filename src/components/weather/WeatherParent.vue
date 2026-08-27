<script setup>
import { computed, onMounted, ref, watch, watchEffect } from 'vue'
import { ElMessage } from 'element-plus'
import { useActivityStore } from '../../stores/activityStore'
import { useConfigStore } from '../../stores/configStore'
import { fetchWeatherList, getWeatherErrorMessage } from '../../services/weatherApi'
import ActivityRecommendation from './ActivityRecommendation.vue'
import BaseDashboardCard from './BaseDashboardCard.vue'
import SearchBar from './SearchBar.vue'
import WeatherCard from './WeatherCard.vue'

const emit = defineEmits(['show-detail'])
const activityStore = useActivityStore()
const configStore = useConfigStore()

const weatherList = ref([])
const searchQuery = ref('')
const selectedCityInfo = ref(null)
const loading = ref(false)
const error = ref('')
const activityOptions = ['산책', '러닝', '자전거']
const activityChangeMessage = ref(`${activityStore.selectedActivity} 활동을 선택했습니다.`)

const selectedActivity = computed({
  get: () => activityStore.selectedActivity,
  set: (activity) => activityStore.setActivity(activity),
})

function updateSearchQuery(query) {
  searchQuery.value = query
}

function selectCity(city) {
  selectedCityInfo.value = city
}

function showDetails(city) {
  emit('show-detail', city.id)
}

async function loadWeatherData() {
  loading.value = true
  error.value = ''
  selectedCityInfo.value = null

  try {
    weatherList.value = await fetchWeatherList()
  } catch (requestError) {
    weatherList.value = []
    error.value = getWeatherErrorMessage(requestError)
    ElMessage.error(error.value)
  } finally {
    loading.value = false
  }
}

onMounted(loadWeatherData)

const filteredWeatherList = computed(() => {
  const keyword = searchQuery.value.trim()
  return weatherList.value.filter((city) => city.name.includes(keyword))
})

const displayedWeatherList = computed(() => {
  const cityList = searchQuery.value.trim() ? filteredWeatherList.value : weatherList.value

  return cityList.map((city) => ({
    ...city,
    displayTemp: configStore.unit === 'celsius' ? city.temp : Math.round((city.temp * 9) / 5 + 32),
  }))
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
  <div class="weather-app">
    <section class="hero">
      <p class="eyebrow">WEATHER ACTIVITY</p>
      <h1>오늘, 밖으로 나가도 좋을까요?</h1>
      <p class="hero-description">
        실제 날씨와 대기질, 자외선 정보를 살펴보고 야외활동 가능 여부를 확인해 보세요.
      </p>
    </section>

    <BaseDashboardCard>
      <template #search>
        <div class="controls">
          <SearchBar :query="searchQuery" @update-query="updateSearchQuery" />

          <div class="activity-picker">
            <span>원하는 야외활동</span>
            <el-segmented v-model="selectedActivity" :options="activityOptions" size="large" />
          </div>

          <p class="activity-change-message">
            {{ activityChangeMessage }} · 현재 {{ activityStore.activityLabel }}
          </p>
        </div>
      </template>

      <template #summary>
        <p class="status-bar" aria-live="polite">
          <template v-if="selectedCityInfo">
            {{ selectedCityInfo.name }}이 선택되었습니다. 현재 날씨는
            {{ selectedCityInfo.status }}입니다.
          </template>
          <template v-else>날씨 카드를 선택해 주세요.</template>
        </p>

        <ActivityRecommendation
          :selected-activity="selectedActivity"
          :selected-city-info="selectedCityInfo"
          :activity-score="activityScore"
        />
      </template>

      <div v-if="loading" class="api-state">
        <p>실제 날씨 데이터를 불러오는 중입니다.</p>
      </div>

      <div v-else-if="error" class="api-state error-state">
        <p>{{ error }}</p>
        <el-button type="danger" plain @click="loadWeatherData">다시 시도</el-button>
      </div>

      <template v-else>
        <WeatherCard
          v-for="city in displayedWeatherList"
          :key="city.id"
          :city="city"
          :selected-activity="selectedActivity"
          :unit-symbol="configStore.unitSymbol"
          @select-card="selectCity"
          @click-detail="showDetails"
        />
      </template>
    </BaseDashboardCard>

    <p
      v-if="!loading && !error && searchQuery.trim() && filteredWeatherList.length === 0"
      class="empty-message"
    >
      검색 결과와 일치하는 도시가 없습니다.
    </p>
  </div>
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

.eyebrow {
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

.controls {
  display: grid;
  grid-template-columns: minmax(240px, 1fr) minmax(380px, 1.4fr);
  gap: 1.25rem;
}

.activity-picker {
  display: grid;
  gap: 0.6rem;
}

.activity-picker > span {
  color: var(--muted);
  font-size: 0.8rem;
  font-weight: 700;
}

:deep(.el-segmented) {
  --el-segmented-item-selected-bg-color: var(--green);
  --el-segmented-item-selected-color: #ffffff;
  width: 100%;
  padding: 0.3rem;
  background: #f1f6f4;
}

:deep(.el-segmented__item) {
  min-height: 2.45rem;
  font-weight: 750;
}

.activity-change-message {
  grid-column: 1 / -1;
  color: var(--muted);
  font-size: 0.82rem;
}

.status-bar {
  padding: 0.85rem 1rem;
  color: #315b53;
  font-weight: 650;
  background: var(--mint);
  border-radius: 0.8rem;
}

.empty-message {
  padding: 3rem 1rem;
  color: var(--muted);
  text-align: center;
}

.api-state {
  grid-column: 1 / -1;
  padding: 3rem 1rem;
  color: var(--muted);
  text-align: center;
  background: #ffffff;
  border: 1px solid var(--line);
  border-radius: 1rem;
}

.error-state {
  color: #9f3a26;
}

.error-state .el-button {
  margin-top: 1rem;
  font-weight: 750;
}

@media (max-width: 820px) {
  .weather-app {
    padding-top: 2.5rem;
  }

  .controls {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .weather-app {
    width: min(100% - 1.25rem, 1120px);
  }
}
</style>
