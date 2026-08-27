<script setup>
import { ref } from 'vue'

const userAge = 20
const ageMessage = ref('나이를 확인해 주세요.')
const myRegion = `Suwon`
const regionGreeting = `웰컴 투 ${myRegion}`
const apiUrl = import.meta.env.VITE_API_URL

console.log('VITE_API_URL:', apiUrl)

function checkAge() {
  if (userAge === 20) {
    ageMessage.value = '20세입니다.'
  }
}
</script>

<template>
  <section class="build-challenge">
    <h2>Vite Build Challenge</h2>
    <p>{{ regionGreeting }}</p>
    <p>API URL: {{ apiUrl }}</p>
    <button type="button" @click="checkAge">나이 확인</button>
    <p>{{ ageMessage }}</p>
  </section>
</template>

<style scoped>
.build-challenge {
  padding: 1rem;
  border: 1px solid #d8e3e0;
  border-radius: 0.75rem;
}
</style>
