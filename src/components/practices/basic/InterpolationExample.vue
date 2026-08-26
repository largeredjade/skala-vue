<script setup>
const courseName = 'Vue Syntax'
const city = 'seoul'
const temperature = 23
</script>

<template>
  <section>
    <h2>Interpolation Example</h2>
    <p>문자열 변수: {{ courseName }}</p>
    <p>JavaScript expression: {{ temperature >= 25 ? '더움' : '선선함' }}</p>
    <p>문자열 method: {{ city.toUpperCase() }}</p>
    <p>Math expression: 체감 예시 {{ Math.round(temperature * 1.08) }}℃</p>
  </section>
</template>
