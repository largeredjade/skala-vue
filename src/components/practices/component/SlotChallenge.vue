<script setup>
import SlotContainer from './SlotContainer.vue'
</script>

<template>
  <SlotContainer>
    <template #header>
      <h2>Named Slot Header</h2>
    </template>

    <p>Default Slot으로 전달한 콘텐츠입니다.</p>

    <template #weather="{ weather, index }">
      <strong>{{ index + 1 }}. {{ weather.name }}</strong>
      <span> / Scoped Slot 상태: {{ weather.status }}</span>
    </template>
  </SlotContainer>
</template>
