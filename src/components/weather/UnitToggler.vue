<script setup>
import { useConfigStore } from '../../stores/configStore'

const configStore = useConfigStore()
</script>

<template>
  <button type="button" class="unit-toggler" @click="configStore.toggleUnit">
    {{ configStore.unitSymbol }}
    <span>{{ configStore.unit === 'celsius' ? '화씨로 전환' : '섭씨로 전환' }}</span>
  </button>
</template>

<style scoped>
.unit-toggler {
  display: flex;
  min-width: 7.4rem;
  padding: 0.5rem 0.7rem;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  color: #176b5b;
  font-weight: 850;
  background: #ffffff;
  border: 1px solid #bfd8d2;
  border-radius: 999px;
  cursor: pointer;
}

.unit-toggler span {
  color: #66777a;
  font-size: 0.7rem;
  font-weight: 700;
}

.unit-toggler:hover {
  background: #edf8f5;
}
</style>
