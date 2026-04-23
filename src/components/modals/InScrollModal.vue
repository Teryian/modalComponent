<script setup lang="ts">
  import AppModal from "../ui/AppModal.vue";
</script>

<template>
  <AppModal title="Внутренний скролл">
    <div v-for="i in 100" :key="i">Строка номер {{ i }}</div>
  </AppModal>
</template>
