<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="simple-view">
    <p class="eyebrow">ABOUT</p>
    <h1>Weather Activity</h1>
    <p>
      날씨를 기반으로 산책, 러닝, 자전거 같은 야외활동 적합도를 확인하는 Vue 학습 프로젝트입니다.
    </p>
    <RouterLink to="/">메인 대시보드로 돌아가기</RouterLink>
  </section>
</template>

<style scoped>
.simple-view {
  width: min(720px, calc(100% - 2rem));
  margin: 0 auto;
  padding: 5rem 0;
  color: #132a2e;
}

.eyebrow {
  margin-bottom: 0.65rem;
  color: #176b5b;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.16em;
}

h1 {
  margin-bottom: 1.25rem;
  font-size: clamp(2.6rem, 8vw, 4.5rem);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.05em;
}

.simple-view > p:not(.eyebrow) {
  margin-bottom: 2rem;
  color: #66777a;
  font-size: 1.08rem;
}

a {
  color: #176b5b;
  font-weight: 750;
  text-decoration: none;
}
</style>
