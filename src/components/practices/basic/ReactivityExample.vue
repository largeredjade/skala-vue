<script setup>
import { ref } from 'vue'

let normalCount = 0
const reactiveCount = ref(0)

function increaseNormalCount() {
  normalCount++
}

function increaseReactiveCount() {
  reactiveCount.value++
}
</script>

<template>
  <section>
    <h2>Reactivity Example</h2>
    <p>일반 변수: {{ normalCount }}</p>
    <button type="button" @click="increaseNormalCount">일반 변수 증가</button>

    <p>ref 반응형 변수: {{ reactiveCount }}</p>
    <button type="button" @click="increaseReactiveCount">ref 변수 증가</button>

    <p>
      일반 변수는 값이 바뀌어도 그 변경만으로 화면을 다시 그리지 않지만, ref 값은 변경 즉시 화면에
      반영됩니다.
    </p>
  </section>
</template>
