<script setup>
defineProps({
  selectedActivity: {
    type: String,
    required: true,
  },
  selectedCityInfo: {
    type: Object,
    default: null,
  },
  activityScore: {
    type: Number,
    default: null,
  },
})
</script>

<template>
  <section v-if="selectedCityInfo" class="score-panel" aria-live="polite">
    <div>
      <p class="score-label">{{ selectedCityInfo.name }} · {{ selectedActivity }} 적합도</p>
      <strong>{{ activityScore }}<span>점</span></strong>
      <el-progress
        class="score-progress"
        :percentage="activityScore"
        :show-text="false"
        :stroke-width="8"
      />
    </div>
    <div class="recommendation-copy">
      <p v-if="activityScore >= 80">활동하기 좋은 조건이에요.</p>
      <p v-else-if="activityScore >= 60">날씨를 살피며 가볍게 활동하세요.</p>
      <p v-else>오늘은 실내 활동을 추천해요.</p>
      <small v-if="selectedCityInfo.aqi >= 4">대기질이 좋지 않아 활동 시간을 줄여 주세요.</small>
      <small v-if="selectedCityInfo.uvIndex >= 6">UV가 높아 자외선 차단이 필요해요.</small>
    </div>
  </section>
</template>

<style scoped>
.score-panel {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 1rem;
  padding: 1.25rem 1.5rem;
  color: #ffffff;
  background: var(--green);
  border-radius: 1rem;
}

.score-label {
  margin-bottom: 0.2rem;
  font-size: 0.8rem;
  font-weight: 700;
  opacity: 0.78;
}

.score-panel strong {
  font-size: 2.4rem;
  font-weight: 800;
  line-height: 1;
}

.score-panel strong span {
  margin-left: 0.2rem;
  font-size: 0.9rem;
  font-weight: 650;
}

.score-progress {
  width: 11rem;
  margin-top: 0.65rem;
  --el-color-primary: #9fe1cf;
}

:deep(.el-progress-bar__outer) {
  background: rgb(255 255 255 / 20%);
}

.recommendation-copy {
  display: grid;
  gap: 0.35rem;
  font-weight: 700;
  text-align: right;
}

.recommendation-copy small {
  font-size: 0.76rem;
  font-weight: 550;
  opacity: 0.78;
}

@media (max-width: 820px) {
  .score-panel {
    align-items: flex-start;
    flex-direction: column;
  }

  .recommendation-copy {
    text-align: left;
  }
}
</style>
