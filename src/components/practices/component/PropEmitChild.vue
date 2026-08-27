<script setup>
defineProps({
  message: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['reply'])

function sendReply() {
  emit('reply', '자식 컴포넌트에서 부모로 보낸 응답입니다.')
}
</script>

<template>
  <div class="prop-emit-child">
    <p>부모가 전달한 props: {{ message }}</p>
    <button type="button" @click="sendReply">부모에게 event 전달</button>
  </div>
</template>

<style scoped>
.prop-emit-child {
  padding: 1rem;
  background: #f0f9ff;
  border: 1px solid #7dd3fc;
  border-radius: 0.75rem;
}
</style>
