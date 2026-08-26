<script setup>
import { ref } from 'vue'

const trustedHtml = '<strong>작성자가 직접 정의한 안전한 HTML입니다.</strong>'
const unsafeHtmlExample = '<img src="x" onerror="alert(\'XSS\')">'
const plainText = '<strong>v-text는 HTML 태그를 문자로 출력합니다.</strong>'
const vueGuideUrl = 'https://vuejs.org/'
const isHighlighted = ref(true)
const textStyle = ref({ color: '#176b87', fontWeight: '700' })
const isButtonDisabled = ref(false)
const temperature = ref(25)
const showWeatherTip = ref(true)
const cityList = [
  { id: 1, name: '서울' },
  { id: 2, name: '수원' },
  { id: 3, name: '부산' },
]
const onceMessage = ref('이 문장은 처음 렌더링된 값으로 유지됩니다.')
const memoCount = ref(0)
const unrelatedCount = ref(0)
</script>

<template>
  <section class="directive-challenge">
    <h2>Vue Directive Challenge</h2>

    <div class="example">
      <h3>v-html과 XSS 주의</h3>
      <p v-html="trustedHtml"></p>
      <p>사용자 입력을 v-html에 전달하면 아래와 같은 코드가 실행될 위험이 있습니다.</p>
      <code v-text="unsafeHtmlExample"></code>
      <p>교육용 공격 문자열은 실행하지 않고 v-text로 안전하게 표시합니다.</p>
    </div>

    <div class="example">
      <h3>v-text</h3>
      <p v-text="plainText"></p>
    </div>

    <div class="example">
      <h3>v-bind</h3>
      <a v-bind:href="vueGuideUrl" v-bind:title="'Vue 공식 문서'">Vue 공식 문서</a>
      <p :class="{ highlighted: isHighlighted }">class binding</p>
      <p :style="textStyle">style binding</p>
      <button type="button" :disabled="isButtonDisabled">v-bind shorthand</button>
    </div>

    <div class="example">
      <h3>v-if / v-else-if / v-else</h3>
      <button type="button" @click="temperature--">-1℃</button>
      <strong>{{ temperature }}℃</strong>
      <button type="button" @click="temperature++">+1℃</button>
      <p v-if="temperature >= 28">매우 더워요.</p>
      <p v-else-if="temperature >= 25">더운 날씨예요.</p>
      <p v-else>선선한 날씨예요.</p>
    </div>

    <div class="example">
      <h3>v-show</h3>
      <button type="button" @click="showWeatherTip = !showWeatherTip">안내 표시 전환</button>
      <p v-show="showWeatherTip">외출 전에 강수 정보를 확인하세요.</p>
    </div>

    <div class="example">
      <h3>v-for + :key</h3>
      <ul>
        <li v-for="cityItem in cityList" :key="cityItem.id">{{ cityItem.name }}</li>
      </ul>
    </div>

    <div class="example">
      <h3>v-pre / v-cloak</h3>
      <p v-pre>{{ 이 내용은 컴파일하지 않고 그대로 표시됩니다. }}</p>
      <p v-cloak>Vue가 마운트되기 전에는 v-cloak CSS로 숨겨집니다.</p>
    </div>

    <div class="example">
      <h3>v-once</h3>
      <p v-once>{{ onceMessage }}</p>
      <button
        type="button"
        @click="onceMessage = '상태는 바뀌지만 위 문장은 다시 그리지 않습니다.'"
      >
        값 변경
      </button>
    </div>

    <div class="example">
      <h3>v-memo</h3>
      <div v-memo="[memoCount]">
        <p>메모 기준 값: {{ memoCount }}</p>
        <p>관련 없는 값: {{ unrelatedCount }}</p>
      </div>
      <button type="button" @click="memoCount++">메모 기준 값 변경</button>
      <button type="button" @click="unrelatedCount++">관련 없는 값 변경</button>
    </div>
  </section>
</template>

<style scoped>
.directive-challenge {
  display: grid;
  gap: 1rem;
}

.example {
  padding: 1rem;
  border: 1px solid #cbd5e1;
  border-radius: 0.75rem;
}

.highlighted {
  padding: 0.5rem;
  background: #fef3c7;
}

[v-cloak] {
  display: none;
}
</style>
