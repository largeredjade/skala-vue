<script setup>
import { ref } from 'vue'

const name = ref('')
const introduction = ref('')
const agree = ref(false)
const activities = ref([])
const weatherPreference = ref('맑음')
const selectedCity = ref('서울')
const lazyMessage = ref('')
const age = ref(20)
const trimmedMessage = ref('')
const chainedMessage = ref('')
</script>

<template>
  <section class="form-challenge">
    <h2>Form Challenge</h2>

    <label>
      이름
      <input v-model="name" type="text" />
    </label>
    <p>입력한 이름: {{ name }}</p>

    <label>
      소개
      <textarea v-model="introduction"></textarea>
    </label>
    <p>소개: {{ introduction }}</p>

    <label><input v-model="agree" type="checkbox" /> 야외활동 안전수칙에 동의</label>
    <p>동의 여부: {{ agree }}</p>

    <fieldset>
      <legend>선호 활동</legend>
      <label><input v-model="activities" type="checkbox" value="산책" /> 산책</label>
      <label><input v-model="activities" type="checkbox" value="러닝" /> 러닝</label>
      <label><input v-model="activities" type="checkbox" value="자전거" /> 자전거</label>
    </fieldset>
    <p>선택한 활동: {{ activities }}</p>

    <fieldset>
      <legend>선호 날씨</legend>
      <label><input v-model="weatherPreference" type="radio" value="맑음" /> 맑음</label>
      <label><input v-model="weatherPreference" type="radio" value="구름" /> 구름</label>
    </fieldset>
    <p>선호 날씨: {{ weatherPreference }}</p>

    <label>
      도시
      <select v-model="selectedCity">
        <option>서울</option>
        <option>수원</option>
        <option>부산</option>
      </select>
    </label>
    <p>선택한 도시: {{ selectedCity }}</p>

    <label>lazy 입력 <input v-model.lazy="lazyMessage" type="text" /></label>
    <p>포커스를 벗어나면 반영: {{ lazyMessage }}</p>

    <label>나이 <input v-model.number="age" type="number" /></label>
    <p>숫자 값: {{ age }}</p>

    <label>trim 입력 <input v-model.trim="trimmedMessage" type="text" /></label>
    <p>공백 제거 값: {{ trimmedMessage }}</p>

    <label>modifier chaining <input v-model.trim.lazy="chainedMessage" type="text" /></label>
    <p>trim + lazy 값: {{ chainedMessage }}</p>
  </section>
</template>

<style scoped>
.form-challenge {
  display: grid;
  gap: 0.75rem;
}

label {
  display: block;
}

fieldset {
  padding: 0.75rem;
}
</style>
