<script setup>
import { useRouter } from 'vue-router'
import WeatherParent from '../components/weather/WeatherParent.vue'

const router = useRouter()

function moveToDetail(cityId) {
  router.push('/weather/' + cityId)
}
</script>

<template>
  <WeatherParent @show-detail="moveToDetail" />
</template>
