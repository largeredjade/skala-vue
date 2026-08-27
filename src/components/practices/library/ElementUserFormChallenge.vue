<script setup>
import { reactive } from 'vue'
import { ElMessage } from 'element-plus'

const userForm = reactive({
  email: '',
  agree: false,
})

function submitForm() {
  if (!userForm.email.includes('@')) {
    ElMessage.error('이메일에 @를 포함해 주세요.')
    return
  }

  if (!userForm.agree) {
    ElMessage.warning('약관에 동의해 주세요.')
    return
  }

  ElMessage.success('사용자 정보가 정상적으로 제출되었습니다.')
}
</script>

<template>
  <el-card class="challenge-card" header="User Form">
    <div class="form-field">
      <label for="user-email">이메일</label>
      <el-input id="user-email" v-model="userForm.email" placeholder="weather@example.com" />
    </div>

    <div class="switch-field">
      <span>약관 동의</span>
      <el-switch v-model="userForm.agree" />
    </div>

    <el-button type="primary" @click="submitForm">제출</el-button>
  </el-card>
</template>

<style scoped>
.challenge-card {
  max-width: 460px;
}

.form-field {
  display: grid;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.form-field label,
.switch-field span {
  font-size: 0.85rem;
  font-weight: 700;
}

.switch-field {
  display: flex;
  margin-bottom: 1rem;
  align-items: center;
  justify-content: space-between;
}
</style>
