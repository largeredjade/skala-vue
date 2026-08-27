<script setup>
const weatherItems = [
  { id: 1, name: '서울', status: '맑음' },
  { id: 2, name: '부산', status: '비' },
]
</script>

<template>
  <section class="slot-container">
    <header>
      <slot name="header">기본 헤더</slot>
    </header>

    <div class="default-slot">
      <slot>기본 콘텐츠가 없습니다.</slot>
    </div>

    <ul>
      <li v-for="(weather, index) in weatherItems" :key="weather.id">
        <slot name="weather" :weather="weather" :index="index">
          {{ weather.name }} · {{ weather.status }}
        </slot>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.slot-container {
  padding: 1rem;
  border: 1px solid #cbd5e1;
  border-radius: 0.75rem;
}

.default-slot {
  margin: 0.75rem 0;
  padding: 0.75rem;
  background: #f8fafc;
}
</style>
