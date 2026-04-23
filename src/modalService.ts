import { reactive, markRaw, type Component } from 'vue';

interface ModalItem {
    component: Component;
    props?: any;
    prevActiveElement?: HTMLElement | null;
}

const stack = reactive<ModalItem[]>([]);

export const modalService = {
    stack,

    show(component: Component, props: any = {}) {
        const prevActiveElement = document.activeElement as HTMLElement;

        stack.push({
            component: markRaw(component),
            props,
            prevActiveElement
        });
    },

    close() {
        const lastModal = stack.pop();

        if (lastModal?.prevActiveElement) {
            setTimeout(() => lastModal.prevActiveElement?.focus(), 0);
        }
    },

    closeAll() {
        if (stack.length === 0) return;

        const firstModal = stack[0];
        stack.length = 0;

        if (firstModal?.prevActiveElement) {
            setTimeout(() => firstModal.prevActiveElement?.focus(), 0);
        }
    }
};
