<script setup>
import { useRouter } from 'vue-router'
import WeatherParent from '../components/weather/WeatherParent.vue'

const router = useRouter()

function moveToDetail({ cityId, activity }) {
  router.push({
    path: '/weather/' + cityId,
    query: { activity },
  })
}
</script>

<template>
  <WeatherParent @show-detail="moveToDetail" />
</template>
