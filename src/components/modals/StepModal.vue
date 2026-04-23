<script setup lang="ts">
  import { modalService } from "../../modalService.ts";
  import StepModal from "./StepModal.vue";
  import AppModal from "../ui/AppModal.vue";
  import AppButton from "../ui/AppButton.vue";

  const props = defineProps<{
    count: number;
  }>();

  const emit = defineEmits<{
    (e: "close"): void;
  }>();

  const showNext = () => {
    modalService.show(StepModal, {
      count: props.count + 1
    });
  }

  const closeAll = () => {
    modalService.closeAll();
  }
</script>

<template>
  <AppModal :title="`Окно ${count}`" @close="emit('close')">



    <template #footer>
      <AppButton label="Открыть ещё" @click="showNext" autofocus/>
      <AppButton label="Закрыть это окно" @click="emit('close')" />
      <AppButton label="Закрыть все окна" @click="closeAll" />
    </template>
  </AppModal>
</template>
