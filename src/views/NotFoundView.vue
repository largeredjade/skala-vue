<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="not-found-view">
    <p>404</p>
    <h1>페이지를 찾을 수 없습니다.</h1>
    <span>입력한 주소를 확인하거나 메인 대시보드로 돌아가 주세요.</span>
    <RouterLink to="/">메인으로 돌아가기</RouterLink>
  </section>
</template>

<style scoped>
.not-found-view {
  display: grid;
  width: min(680px, calc(100% - 2rem));
  min-height: calc(100vh - 4.25rem);
  margin: 0 auto;
  place-content: center;
  color: #132a2e;
  text-align: center;
}

.not-found-view p {
  color: #176b5b;
  font-size: 0.8rem;
  font-weight: 850;
  letter-spacing: 0.16em;
}

h1 {
  margin: 0.6rem 0 1rem;
  font-size: clamp(2.2rem, 7vw, 4rem);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.05em;
}

span {
  color: #66777a;
}

a {
  width: fit-content;
  margin: 2rem auto 0;
  padding: 0.75rem 1rem;
  color: #ffffff;
  font-weight: 750;
  text-decoration: none;
  background: #176b5b;
  border-radius: 0.75rem;
}
</style>
