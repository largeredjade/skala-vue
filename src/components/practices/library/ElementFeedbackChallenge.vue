<script setup>
import { onBeforeUnmount, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const downloadProgress = ref(0)
const isDownloading = ref(false)
let downloadTimer = null

async function confirmDelete() {
  try {
    await ElMessageBox.confirm('선택한 파일을 삭제할까요?', '삭제 확인', {
      confirmButtonText: '삭제',
      cancelButtonText: '취소',
      type: 'warning',
    })
    ElMessage.success('파일을 삭제했습니다.')
  } catch {
    ElMessage.info('삭제를 취소했습니다.')
  }
}

function startDownload() {
  if (isDownloading.value) return

  downloadProgress.value = 0
  isDownloading.value = true

  downloadTimer = window.setInterval(() => {
    downloadProgress.value += 10

    if (downloadProgress.value >= 100) {
      window.clearInterval(downloadTimer)
      downloadTimer = null
      isDownloading.value = false
      ElMessage.success('동기화가 완료되었습니다.')
    }
  }, 250)
}

onBeforeUnmount(() => {
  if (downloadTimer) {
    window.clearInterval(downloadTimer)
  }
})
</script>

<template>
  <el-card class="challenge-card" header="Message / Confirm / Progress">
    <div class="button-row">
      <el-button type="danger" plain @click="confirmDelete">파일 삭제</el-button>
      <el-button type="primary" :loading="isDownloading" @click="startDownload">
        {{ isDownloading ? '동기화 중' : '동기화 시작' }}
      </el-button>
    </div>

    <el-progress
      :percentage="downloadProgress"
      :status="downloadProgress === 100 ? 'success' : ''"
    />
  </el-card>
</template>

<style scoped>
.challenge-card {
  max-width: 520px;
}

.button-row {
  display: flex;
  margin-bottom: 1.25rem;
  gap: 0.75rem;
}
</style>
