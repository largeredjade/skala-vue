<template>
  <section class="guide-view">
    <header>
      <p class="eyebrow">ACTIVITY GUIDE</p>
      <h1>날씨에 맞는 활동 고르기</h1>
      <p>활동마다 더 주의해서 살펴봐야 하는 날씨 조건이 다릅니다.</p>
    </header>

    <div class="guide-grid">
      <article>
        <span>01</span>
        <h2>산책</h2>
        <p>비에 영향을 받지만 다른 활동보다 기온, 습도, 바람 조건을 느슨하게 판단합니다.</p>
      </article>
      <article>
        <span>02</span>
        <h2>러닝</h2>
        <p>비와 높은 기온·습도에 민감합니다. 더운 날에는 운동 강도를 낮추는 것이 좋습니다.</p>
      </article>
      <article>
        <span>03</span>
        <h2>자전거</h2>
        <p>젖은 노면과 강한 바람에 가장 민감하므로 비와 풍속을 우선 확인합니다.</p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.guide-view {
  width: min(1000px, calc(100% - 2rem));
  margin: 0 auto;
  padding: 4rem 0 5rem;
  color: #132a2e;
}

header {
  max-width: 680px;
  margin-bottom: 2.5rem;
}

.eyebrow {
  margin-bottom: 0.65rem;
  color: #176b5b;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.16em;
}

h1 {
  margin-bottom: 1rem;
  font-size: clamp(2.4rem, 7vw, 4rem);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.05em;
}

header > p:not(.eyebrow) {
  color: #66777a;
  font-size: 1.05rem;
}

.guide-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

article {
  min-height: 260px;
  padding: 1.5rem;
  background: #ffffff;
  border: 1px solid #dce7e5;
  border-radius: 1.1rem;
}

article span {
  color: #176b5b;
  font-size: 0.75rem;
  font-weight: 800;
}

h2 {
  margin: 3rem 0 0.8rem;
  font-size: 1.8rem;
  font-weight: 800;
}

article p {
  color: #66777a;
}

@media (max-width: 720px) {
  .guide-grid {
    grid-template-columns: 1fr;
  }

  article {
    min-height: auto;
  }

  h2 {
    margin-top: 1.5rem;
  }
}
</style>
