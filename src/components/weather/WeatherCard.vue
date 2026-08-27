<script setup>
const props = defineProps({
  city: {
    type: Object,
    required: true,
  },
  selectedActivity: {
    type: String,
    required: true,
  },
  unitSymbol: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['select-card', 'click-detail'])

function selectCard() {
  emit('select-card', props.city)
}

function clickDetail() {
  emit('click-detail', props.city)
}
</script>

<template>
  <el-card class="weather-card" shadow="hover" @click="selectCard">
    <div class="card-heading">
      <div>
        <p class="city-label">CITY</p>
        <h2>{{ city.name }}</h2>
      </div>
      <el-tag class="weather-status" effect="light" round>{{ city.description }}</el-tag>
    </div>

    <div class="temperature-row">
      <strong
        >{{ city.displayTemp }}<span>{{ unitSymbol }}</span></strong
      >
      <span v-if="city.temp >= 25" class="temperature-label hot">더움</span>
      <span v-else class="temperature-label cool">선선함</span>
    </div>

    <dl class="weather-details">
      <div>
        <dt>습도</dt>
        <dd>{{ city.humidity }}%</dd>
      </div>
      <div>
        <dt>바람</dt>
        <dd>{{ city.wind }}m/s</dd>
      </div>
      <div>
        <dt>대기질</dt>
        <dd>AQI {{ city.aqi }}</dd>
      </div>
      <div>
        <dt>자외선</dt>
        <dd>UV {{ city.uvIndex }}</dd>
      </div>
    </dl>

    <div class="activity-guide">
      <p class="guide-title">{{ selectedActivity }} 안내</p>
      <p v-if="city.status === '비'" class="not-recommended">
        비가 내려 {{ selectedActivity }} 활동을 추천하지 않아요.
      </p>
      <p v-else-if="city.status === '맑음' || city.status === '구름'" class="available">
        현재 날씨에는 {{ selectedActivity }} 활동이 가능해요.
      </p>
      <p v-else>외출 전에 날씨를 다시 확인해 주세요.</p>
    </div>

    <el-button class="detail-button" plain @click.stop="clickDetail">상세보기</el-button>
  </el-card>
</template>

<style scoped>
.weather-card {
  min-height: 440px;
  --el-card-border-color: var(--line);
  border-radius: 1.25rem;
  box-shadow: 0 14px 40px rgb(28 68 61 / 6%);
  cursor: pointer;
  transition:
    transform 160ms ease,
    box-shadow 160ms ease;
}

:deep(.el-card__body) {
  display: flex;
  min-height: 438px;
  padding: 1.5rem;
  flex-direction: column;
}

.weather-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 45px rgb(28 68 61 / 12%);
}

.card-heading,
.temperature-row,
.weather-details div {
  display: flex;
  align-items: center;
}

.card-heading,
.temperature-row {
  justify-content: space-between;
}

.city-label {
  margin-bottom: 0.5rem;
  color: var(--green);
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.16em;
}

.card-heading h2 {
  font-size: 1.6rem;
  font-weight: 750;
}

.weather-status {
  --el-tag-bg-color: #eef5f3;
  --el-tag-border-color: #cfe3de;
  --el-tag-text-color: #315b53;
  font-weight: 750;
}

.temperature-row {
  padding: 2.25rem 0;
}

.temperature-row strong {
  font-size: 3.5rem;
  font-weight: 750;
  line-height: 1;
  letter-spacing: -0.06em;
}

.temperature-row strong span {
  margin-left: 0.2rem;
  color: var(--muted);
  font-size: 1.2rem;
  font-weight: 600;
  letter-spacing: 0;
}

.temperature-label {
  padding: 0.35rem 0.65rem;
  font-size: 0.78rem;
  font-weight: 750;
  border-radius: 999px;
}

.temperature-label.hot {
  color: #a33a20;
  background: #fff0e8;
}

.temperature-label.cool {
  color: #176b87;
  background: #e6f7fb;
}

.weather-details {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.weather-details div {
  flex: 1;
  justify-content: space-between;
  padding: 0.7rem;
  background: #f7faf9;
  border-radius: 0.65rem;
}

.weather-details dt {
  color: var(--muted);
  font-size: 0.78rem;
}

.weather-details dd {
  margin: 0;
  font-weight: 750;
}

.activity-guide {
  min-height: 98px;
  margin-bottom: 1rem;
  padding: 0.85rem;
  background: var(--mint);
  border-radius: 0.75rem;
}

.guide-title {
  margin-bottom: 0.25rem;
  font-size: 0.78rem;
  font-weight: 800;
}

.activity-guide p:last-child {
  color: #315b53;
  font-size: 0.88rem;
}

.activity-guide .not-recommended {
  color: #9f3a26;
}

.detail-button {
  width: 100%;
  margin-top: auto;
  --el-button-border-color: #8cc9bd;
  --el-button-text-color: var(--green);
  --el-button-hover-bg-color: #f0faf7;
  --el-button-hover-border-color: #55a998;
  --el-button-hover-text-color: var(--green);
  font-weight: 750;
}

@media (max-width: 820px) {
  .weather-card {
    min-height: auto;
  }

  :deep(.el-card__body) {
    min-height: auto;
  }
}
</style>
