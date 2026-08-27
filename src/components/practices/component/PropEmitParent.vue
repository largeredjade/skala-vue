<script setup>
import { ref } from 'vue'
import PropEmitChild from './PropEmitChild.vue'

const parentMessage = ref('부모가 관리하는 메시지입니다.')
const childReply = ref('자식의 응답을 기다리는 중입니다.')

function receiveReply(message) {
  childReply.value = message
}
</script>

<template>
  <section class="prop-emit-parent">
    <h2>Props & Emits Example</h2>
    <input v-model="parentMessage" aria-label="자식에게 전달할 메시지" />
    <PropEmitChild :message="parentMessage" @reply="receiveReply" />
    <p>부모가 받은 event: {{ childReply }}</p>
  </section>
</template>

<style scoped>
.prop-emit-parent {
  display: grid;
  gap: 0.75rem;
}
</style>
