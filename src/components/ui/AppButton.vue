<script setup lang="ts">
  defineProps<{
    label: string;
  }>()
</script>

<template>
  <button type="button" v-bind="$attrs">{{ label }}</button>
</template>

<style scoped>
  button {
    user-select: none;
    cursor: pointer;
    border-radius: 8px;
    padding: 10px 20px;
    font-size: 16px;
    border: none;
    color: #fff;
    background-color: #345678;
    margin: 10px;
  }

  button:hover {
    background-color: #456789;
  }

  button:active {
    opacity: 0.8;
  }
</style>
