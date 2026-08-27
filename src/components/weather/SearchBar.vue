<script setup>
defineProps({
  query: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['update-query'])

function updateQuery(event) {
  emit('update-query', event.target.value)
}
</script>

<template>
  <label class="search-field" for="city-search">
    <span>도시 검색</span>
    <input
      id="city-search"
      type="search"
      placeholder="서울, 수원, 부산"
      :value="query"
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

.search-field input {
  width: 100%;
  height: 3rem;
  padding: 0 0.9rem;
  color: var(--ink);
  background: #f7faf9;
  border: 1px solid var(--line);
  border-radius: 0.75rem;
  outline: none;
}

.search-field input:focus {
  border-color: #55a998;
  box-shadow: 0 0 0 3px rgb(85 169 152 / 15%);
}
</style>
