<script setup>
defineProps({
  query: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['update-query'])

function updateQuery(query) {
  emit('update-query', query)
}
</script>

<template>
  <label class="search-field" for="city-search">
    <span>도시 검색</span>
    <el-input
      id="city-search"
      class="city-input"
      placeholder="서울, 수원, 부산"
      clearable
      :model-value="query"
      @input="updateQuery"
    />
  </label>
</template>

<style scoped>
.search-field > span {
  display: block;
  margin-bottom: 0.6rem;
  color: var(--muted);
  font-size: 0.8rem;
  font-weight: 700;
}

.city-input {
  --el-input-height: 3rem;
  --el-input-border-radius: 0.75rem;
  --el-input-focus-border-color: #55a998;
  --el-input-hover-border-color: #8cc9bd;
}

:deep(.el-input__wrapper) {
  background: #f7faf9;
}
</style>
