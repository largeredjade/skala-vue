<script setup>
import axios from 'axios'
import { ref } from 'vue'

const weatherData = ref(null)
const loading = ref(false)
const error = ref('')

async function loadWeather() {
  loading.value = true
  error.value = ''
  weatherData.value = null

  try {
    const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY

    if (!apiKey) {
      throw new Error('API Key가 설정되지 않았습니다.')
    }

    const response = await axios.get('https://api.openweathermap.org/data/2.5/weather', {
      params: {
        q: 'Seoul,KR',
        appid: apiKey,
        units: 'metric',
        lang: 'kr',
      },
    })

    weatherData.value = response.data
  } catch (requestError) {
    error.value = `요청 실패: ${requestError.message}`
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="axios-example">
    <h2>Axios Weather Example</h2>
    <button type="button" :disabled="loading" @click="loadWeather">서울 날씨 요청</button>

    <p v-if="loading">날씨 요청 중...</p>
    <p v-else-if="error" class="error-message">{{ error }}</p>
    <dl v-else-if="weatherData">
      <div>
        <dt>도시</dt>
        <dd>{{ weatherData.name }}</dd>
      </div>
      <div>
        <dt>기온</dt>
        <dd>{{ weatherData.main.temp }}℃</dd>
      </div>
      <div>
        <dt>날씨</dt>
        <dd>{{ weatherData.weather[0].description }}</dd>
      </div>
    </dl>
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

dl div {
  display: flex;
  gap: 0.5rem;
}

dd {
  margin: 0;
}
</style>
