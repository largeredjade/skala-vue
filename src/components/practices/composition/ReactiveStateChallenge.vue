<script setup>
import { reactive, ref } from 'vue'

const count = ref(0)
const refWeather = ref({
  city: '서울',
  activities: ['산책'],
})

const weatherState = reactive({
  city: '수원',
  temp: 23,
  activities: ['러닝'],
})

function updateRefState() {
  count.value++
  refWeather.value.city = '부산'
  refWeather.value.activities.push('자전거')
}

function updateReactiveState() {
  weatherState.temp++
  weatherState.activities.push('산책')
}
</script>

<template>
  <section class="reactive-state-challenge">
    <h2>Reactive State Challenge</h2>

    <div>
      <h3>ref() Example</h3>
      <p>원시 값 count: {{ count }}</p>
      <p>객체 도시: {{ refWeather.city }}</p>
      <p>객체 안의 배열: {{ refWeather.activities }}</p>
      <button type="button" @click="updateRefState">ref 상태 변경</button>
    </div>

    <div>
      <h3>reactive() Example</h3>
      <p>도시: {{ weatherState.city }}</p>
      <p>기온: {{ weatherState.temp }}℃</p>
      <p>배열: {{ weatherState.activities }}</p>
      <button type="button" @click="updateReactiveState">reactive 객체와 배열 변경</button>
    </div>
  </section>
</template>

<style scoped>
.reactive-state-challenge {
  display: grid;
  gap: 1rem;
}

.reactive-state-challenge > div {
  padding: 1rem;
  border: 1px solid #cbd5e1;
  border-radius: 0.75rem;
}
</style>
