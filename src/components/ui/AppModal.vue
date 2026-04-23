<script setup lang="ts">
  import { ref } from "vue";

  defineProps<{
    title: string;
    test_height?: string;
  }>();


  const emit = defineEmits<{
    (e: 'close'): void;
  }>();

  const startedOnOverlay = ref(false);

  const handleOverlayMouseUp = () => {
    if (startedOnOverlay.value) {
      emit('close');
    }
    startedOnOverlay.value = false;
  }
</script>

<template>
  <div class="modal-overlay"
       @mousedown.self="startedOnOverlay = true"
       @mouseup.self="handleOverlayMouseUp">

    <div class="modal-container" @mousedown="startedOnOverlay = false" tabindex="-1" :style="{ height: test_height || '800px' }">

      <div class="modal-header">
        <div></div>
        <h2>{{ title }}</h2>
        <button type="button" class="close-button" @click="emit('close')">&times;</button>
      </div>

      <div class="modal-body">
        <slot></slot>
      </div>

      <div class="modal-footer">
        <slot name="footer"></slot>
      </div>

    </div>

  </div>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  overflow-y: auto;
  padding: 40px;
  box-sizing: border-box;
}

.modal-container {
  display: flex;
  flex-direction: column;
  width: 90%;
  max-width: 700px;
  flex-shrink: 0;
  border-radius: 8px;
  overflow: hidden;
  background-color: #fff;
  margin: auto;
  outline: none;
}

.modal-header {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  padding: 20px;
  gap: 15px;
  background-color: #DDD;
}

.modal-header h2 {
  margin: 0;
  text-align: center;
}

.close-button {
  user-select: none;
  cursor: pointer;
  justify-self: end;
  font-size: 16px;
  background-color: #FF0000;
  border: none;
  border-radius: 8px;
  padding: 3px 5px;
}

.modal-body {
  flex: 1;
  font-size: 20px;
  padding: 20px;
  word-break: break-word;
  overflow-y: auto;
}

.modal-footer {
  display: grid;
  grid-auto-flow: column;
  padding: 20px;
}
</style>
