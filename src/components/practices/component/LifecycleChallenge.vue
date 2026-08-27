<script setup>
import {
  onBeforeMount,
  onBeforeUnmount,
  onBeforeUpdate,
  onMounted,
  onUnmounted,
  onUpdated,
  ref,
} from 'vue'

const count = ref(0)

onBeforeMount(() => {
  console.log('LifecycleChallenge: onBeforeMount')
})

onMounted(() => {
  console.log('LifecycleChallenge: onMounted')
})

onBeforeUpdate(() => {
  console.log('LifecycleChallenge: onBeforeUpdate', count.value)
})

onUpdated(() => {
  console.log('LifecycleChallenge: onUpdated', count.value)
})

onBeforeUnmount(() => {
  console.log('LifecycleChallenge: onBeforeUnmount')
})

onUnmounted(() => {
  console.log('LifecycleChallenge: onUnmounted')
})
</script>

<template>
  <section class="lifecycle-challenge">
    <h2>Lifecycle Hook Example</h2>
    <p>현재 count: {{ count }}</p>
    <button type="button" @click="count++">상태 변경</button>
    <p>마운트, 업데이트, 언마운트 hook의 실행 시점은 콘솔에서 확인합니다.</p>
  </section>
</template>

<style scoped>
.lifecycle-challenge {
  padding: 1rem;
  border: 1px solid #cbd5e1;
  border-radius: 0.75rem;
}
</style>
