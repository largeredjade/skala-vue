<script setup>
import { useConfigStore } from '../../stores/configStore'

const configStore = useConfigStore()
</script>

<template>
  <el-button class="unit-toggler" round @click="configStore.toggleUnit">
    {{ configStore.unitSymbol }}
    <span>{{ configStore.unit === 'celsius' ? '화씨로 전환' : '섭씨로 전환' }}</span>
  </el-button>
</template>

<style scoped>
.unit-toggler {
  min-width: 7.4rem;
  --el-button-bg-color: #ffffff;
  --el-button-border-color: #bfd8d2;
  --el-button-hover-bg-color: #edf8f5;
  --el-button-hover-border-color: #55a998;
  --el-button-hover-text-color: #176b5b;
  color: #176b5b;
  font-weight: 850;
}

.unit-toggler span {
  color: #66777a;
  font-size: 0.7rem;
  font-weight: 700;
}
</style>
