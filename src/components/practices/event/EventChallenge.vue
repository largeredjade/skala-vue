<script setup>
import { ref } from 'vue'

const inlineCount = ref(0)
const methodCount = ref(0)
const eventMessage = ref('이벤트를 실행해 보세요.')
const parentMessage = ref('부모 영역 이벤트 대기 중')
const onceMessage = ref('아직 실행되지 않았습니다.')

function increaseMethodCount() {
  methodCount.value++
}

function checkEvent(event) {
  eventMessage.value = `${event.type} 이벤트가 ${event.currentTarget.tagName}에서 발생했습니다.`
}

function sendMessage(message, event) {
  eventMessage.value = `${message} / 이벤트 타입: ${event.type}`
}

function submitForm() {
  eventMessage.value = '기본 submit 동작을 막고 폼을 처리했습니다.'
}
</script>

<template>
  <section class="event-challenge">
    <h2>Event Handling Challenge</h2>

    <p>Inline Handler: {{ inlineCount }}</p>
    <button type="button" @click="inlineCount++">Inline 증가</button>

    <p>Method Handler: {{ methodCount }}</p>
    <button type="button" @click="increaseMethodCount">Method 증가</button>

    <button type="button" @click="checkEvent">Event Object 확인</button>
    <button type="button" @click="sendMessage('별도 parameter 전달', $event)">
      parameter + $event
    </button>

    <form @submit.prevent="submitForm">
      <button type="submit">.prevent로 제출</button>
    </form>

    <div class="parent-area" @click="parentMessage = '부모 영역을 클릭했습니다.'">
      <p>{{ parentMessage }}</p>
      <button type="button" @click.stop="eventMessage = '.stop으로 부모 클릭을 막았습니다.'">
        .stop 버튼
      </button>
    </div>

    <button type="button" @click.once="onceMessage = '.once 이벤트가 한 번 실행되었습니다.'">
      한 번만 실행
    </button>
    <p>{{ onceMessage }}</p>
    <p>{{ eventMessage }}</p>
  </section>
</template>

<style scoped>
.event-challenge {
  display: grid;
  gap: 0.75rem;
}

.parent-area {
  padding: 1rem;
  background: #e0f2fe;
  border: 1px solid #7dd3fc;
}
</style>
