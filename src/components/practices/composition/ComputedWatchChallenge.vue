<script setup>
import { computed, reactive, ref, watch, watchEffect } from 'vue'

const price = ref(12000)
const quantity = ref(2)
const unrelatedCount = ref(0)

const computedTotal = computed(() => {
  console.log('computed 평가: price 또는 quantity가 바뀔 때 실행')
  return price.value * quantity.value
})

function methodTotal() {
  console.log('method 실행: 화면이 다시 렌더링될 때마다 호출')
  return price.value * quantity.value
}

const weatherStatus = ref('맑음')
const watchMessage = ref('날씨 상태 변경을 기다리는 중입니다.')

watch(weatherStatus, (newStatus, oldStatus) => {
  watchMessage.value = `${oldStatus}에서 ${newStatus}(으)로 변경되었습니다.`
})

const firstName = ref('길동')
const lastName = ref('홍')
const multiSourceMessage = ref('이름 변경을 기다리는 중입니다.')

watch([firstName, lastName], ([newFirstName, newLastName]) => {
  multiSourceMessage.value = `전체 이름: ${newLastName}${newFirstName}`
})

const userSettings = ref({
  activity: {
    name: '산책',
    minutes: 30,
  },
})
const deepWatchMessage = ref('중첩 설정 변경을 기다리는 중입니다.')

watch(
  userSettings,
  () => {
    deepWatchMessage.value = `활동 시간이 ${userSettings.value.activity.minutes}분으로 변경되었습니다.`
  },
  { deep: true },
)

const reactiveWeather = reactive({
  city: '서울',
  temp: 24,
})
const reactiveWatchMessage = ref('reactive 데이터 변경을 기다리는 중입니다.')

watch(reactiveWeather, (newWeather) => {
  reactiveWatchMessage.value = `${newWeather.city} 기온: ${newWeather.temp}℃`
})

const searchQuery = ref('')
const watchEffectMessage = ref('')

watchEffect(() => {
  watchEffectMessage.value = searchQuery.value
    ? `자동 추적한 검색어: ${searchQuery.value}`
    : '검색어가 비어 있습니다.'
  console.log('watchEffect 검색어:', searchQuery.value)
})
</script>

<template>
  <section class="computed-watch-challenge">
    <h2>Computed & Watchers Challenge</h2>

    <div class="example">
      <h3>computed() Example</h3>
      <p>computed 결과 1: {{ computedTotal }}</p>
      <p>computed 결과 2: {{ computedTotal }}</p>
      <p>method 결과 1: {{ methodTotal() }}</p>
      <p>method 결과 2: {{ methodTotal() }}</p>
      <button type="button" @click="quantity++">수량 변경</button>
      <button type="button" @click="unrelatedCount++">관련 없는 상태 변경</button>
      <p>관련 없는 값: {{ unrelatedCount }}</p>
      <p>콘솔에서 computed의 캐싱과 method의 반복 호출 차이를 확인합니다.</p>
    </div>

    <div class="example">
      <h3>watch() Example</h3>
      <button type="button" @click="weatherStatus = weatherStatus === '맑음' ? '비' : '맑음'">
        날씨 변경
      </button>
      <p>{{ watchMessage }}</p>
    </div>

    <div class="example">
      <h3>watch() Multi-Source Example</h3>
      <input v-model="lastName" aria-label="성" />
      <input v-model="firstName" aria-label="이름" />
      <p>{{ multiSourceMessage }}</p>
    </div>

    <div class="example">
      <h3>watch() Deep Watch Example</h3>
      <button type="button" @click="userSettings.activity.minutes += 10">
        중첩 활동 시간 변경
      </button>
      <p>{{ deepWatchMessage }}</p>
    </div>

    <div class="example">
      <h3>reactive 데이터 watch Example</h3>
      <button type="button" @click="reactiveWeather.temp++">reactive 기온 변경</button>
      <p>{{ reactiveWatchMessage }}</p>
    </div>

    <div class="example">
      <h3>watchEffect() Example</h3>
      <input v-model="searchQuery" placeholder="검색어 입력" />
      <p>{{ watchEffectMessage }}</p>
    </div>
  </section>
</template>

<style scoped>
.computed-watch-challenge {
  display: grid;
  gap: 1rem;
}

.example {
  padding: 1rem;
  border: 1px solid #cbd5e1;
  border-radius: 0.75rem;
}

button,
input {
  margin: 0.25rem;
}
</style>
