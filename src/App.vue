<template>
  <VContainer fluid class="d-flex justify-space-between align-center main-layout">
    <div>왼쪽 콘텐츠</div>
    <div>오른쪽 콘텐츠</div>
  </VContainer>
</template>

<style scoped>
.main-layout {
  width: 100%; /* 보통 1920px 고정 대신 100% 사용 */
  min-width: 1023px; /* PC 브레이크포인트 */
  max-width: 1920px; /* 디자인 최대폭 */
}
</style>
