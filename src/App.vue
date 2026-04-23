<script setup lang="ts">
  import { computed } from "vue";
  import { modalService } from "./modalService.ts";
  import AppButton from "./components/ui/AppButton.vue";
  import AppModalManager from "./components/ui/AppModalManager.vue";

  import SimpleModal from "./components/modals/SimpleModal.vue";
  import InScrollModal from "./components/modals/InScrollModal.vue";
  import OutScrollModal from "./components/modals/OutScrollModal.vue";
  import StepModal from "./components/modals/StepModal.vue";

  const isAnyModalOpen = computed(() => modalService.stack.length > 0);

  const openSimpleModal = () => modalService.show(SimpleModal);
  const openInScrollModal = () => modalService.show(InScrollModal);
  const openOutScrollModal = () => modalService.show(OutScrollModal);
  const openStepModal = () => modalService.show(StepModal, { count: 1 });
</script>

<template>
  <div class="app-container" :inert="isAnyModalOpen">
    <div class="TestSimpleModal">
      <AppButton label="Открыть простое модальное окно" @click="openSimpleModal" />
    </div>
    
    <div class="TestInscrollModal">
      <AppButton label="Открыть модальное окно с внутренним скроллом" @click="openInScrollModal" />
    </div>
    
    <div class="TestOutscrollModal">
      <AppButton label="Открыть модальное окно с внешним скроллом" @click="openOutScrollModal" />
    </div>
    
    <div class="TestStepModal">
      <AppButton label="Открыть цепочку модальных окон" @click="openStepModal" />
    </div>
  </div>

  <AppModalManager />
</template>
