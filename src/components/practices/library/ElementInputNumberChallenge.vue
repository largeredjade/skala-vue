<script setup>
import { ref } from 'vue'

const productQuantity = ref(1)
const productRate = ref(3)
</script>

<template>
  <el-card class="challenge-card" header="Product Input Number">
    <div class="number-field">
      <label for="product-quantity">상품 수량</label>
      <el-input-number id="product-quantity" v-model="productQuantity" :min="1" :max="20" />
    </div>

    <div class="number-field">
      <label for="product-rate">상품 평점</label>
      <el-input-number id="product-rate" v-model="productRate" :min="1" :max="5" :step="0.5" />
    </div>

    <p>수량 {{ productQuantity }}개 · 평점 {{ productRate }}점</p>
  </el-card>
</template>

<style scoped>
.challenge-card {
  max-width: 460px;
}

.number-field {
  display: flex;
  margin-bottom: 1rem;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.number-field label {
  font-size: 0.85rem;
  font-weight: 700;
}
</style>
