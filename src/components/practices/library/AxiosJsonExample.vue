<script setup>
import axios from 'axios'
import { ref } from 'vue'

const post = ref(null)
const loading = ref(false)
const error = ref('')

async function loadPost() {
  loading.value = true
  error.value = ''
  post.value = null

  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts/1')
    post.value = response.data
  } catch (requestError) {
    error.value = `요청 실패: ${requestError.message}`
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="axios-example">
    <h2>Axios JSON Example</h2>
    <button type="button" :disabled="loading" @click="loadPost">JSON 데이터 요청</button>

    <p v-if="loading">JSON 요청 중...</p>
    <p v-else-if="error" class="error-message">{{ error }}</p>
    <article v-else-if="post">
      <p>Post ID: {{ post.id }}</p>
      <h3>{{ post.title }}</h3>
      <p>{{ post.body }}</p>
    </article>
  </section>
</template>

<style scoped>
.axios-example {
  padding: 1rem;
  border: 1px solid #cbd5e1;
  border-radius: 0.75rem;
}

.error-message {
  color: #b42318;
}
</style>
