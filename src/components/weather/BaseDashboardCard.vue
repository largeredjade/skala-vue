<template>
  <section class="dashboard-card">
    <div class="search-area">
      <slot name="search"></slot>
    </div>

    <div class="summary-area">
      <slot name="summary"></slot>
    </div>

    <div class="list-area" aria-label="도시별 날씨">
      <slot></slot>
    </div>
  </section>
</template>

<style scoped>
.search-area {
  padding: 1.25rem;
  background: #ffffff;
  border: 1px solid var(--line);
  border-radius: 1.25rem;
  box-shadow: 0 20px 50px rgb(28 68 61 / 8%);
}

.summary-area {
  margin: 1.25rem 0;
}

.list-area {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

@media (max-width: 820px) {
  .list-area {
    grid-template-columns: 1fr;
  }
}
</style>
