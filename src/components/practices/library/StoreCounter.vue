<script setup>
import { storeToRefs } from 'pinia'
import { useCounterStore } from '../../../stores/counter'

const counterStore = useCounterStore()
const { count, doubleCount } = storeToRefs(counterStore)
</script>

<template>
  <section class="store-counter">
    <h2>Pinia Counter Store</h2>
    <p>state count: {{ count }}</p>
    <p>getter doubleCount: {{ doubleCount }}</p>
    <button type="button" @click="counterStore.increment">action increment</button>
  </section>
</template>

<style scoped>
.store-counter {
  padding: 1rem;
  border: 1px solid #cbd5e1;
  border-radius: 0.75rem;
}
</style>
