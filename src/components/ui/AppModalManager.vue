<script setup lang="ts">
  import { computed, nextTick, onMounted, onUnmounted, watch } from 'vue';
  import { modalService } from "../../modalService.ts";

  const activeModal = computed(() => {
    return modalService.stack[modalService.stack.length - 1];
  });

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && modalService.stack.length > 0) {
      modalService.close();
    }
  };

  onMounted(() => {
    window.addEventListener('keydown', handleKeyDown);
  });

  onUnmounted(() => {
    window.removeEventListener('keydown', handleKeyDown);
    document.body.style.overflow = "";
  });

  watch(activeModal, (newModal) => {
    if (newModal) {
      document.body.style.overflow = "hidden";
      nextTick(() => {
        const container = document.querySelector(".modal-container");
        const defaultFocusable = container?.querySelector("[autofocus]") as HTMLElement;
        const alternativeFocusable = container?.querySelector("button") as HTMLElement;
        if (defaultFocusable) {
          defaultFocusable.focus();
        } else if (alternativeFocusable) {
          alternativeFocusable.focus();
        } else {
          (container as HTMLElement)?.focus();
        }
      });
    } else {
      document.body.style.overflow = "";
    }
  });
</script>

<template>
  <Teleport to="body">
    <component
        v-if="activeModal"
        :is="activeModal.component"
        v-bind="activeModal.props"
        @close="modalService.close()"
    />
  </Teleport>
</template>
