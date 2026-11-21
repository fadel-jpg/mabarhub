<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  open: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    required: true,
  },
  titleId: {
    type: String,
    default: 'mh-modal-title',
  },
})

const emit = defineEmits(['close'])

const dialogRef = ref(null)
let pressedOutside = false

function isOutsideDialog(event, dialog) {
  const rect = dialog.getBoundingClientRect()
  return (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  )
}

function handlePointerDown(event) {
  const dialog = dialogRef.value
  if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return
  pressedOutside = isOutsideDialog(event, dialog)
}

function handlePointerUp(event) {
  const dialog = dialogRef.value
  if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return
  if (pressedOutside && isOutsideDialog(event, dialog)) {
    dialog.close()
  }
  pressedOutside = false
}

function handleNativeClose() {
  const dialog = dialogRef.value
  if (dialog) {
    dialog.returnValue = ''
  }
  if (props.open) {
    emit('close')
  }
}

function requestClose() {
  const dialog = dialogRef.value
  if (dialog && dialog.open) {
    dialog.close()
  } else {
    emit('close')
  }
}

watch(
  () => props.open,
  (isOpen) => {
    const dialog = dialogRef.value
    if (!dialog) return
    if (isOpen && !dialog.open) {
      dialog.showModal()
    } else if (!isOpen && dialog.open) {
      dialog.close()
    }
  }
)

onMounted(() => {
  const dialog = dialogRef.value
  if (props.open && dialog && !dialog.open) {
    dialog.showModal()
  }
})

onUnmounted(() => {
  const dialog = dialogRef.value
  if (dialog && dialog.open) {
    dialog.close()
  }
})
</script>

<template>
  <dialog
    ref="dialogRef"
    class="mh-dialog"
    closedby="any"
    :aria-labelledby="titleId"
    @close="handleNativeClose"
    @pointerdown="handlePointerDown"
    @pointerup="handlePointerUp"
  >
    <div class="flex items-center justify-between gap-4 border-b border-[var(--mh-border)] px-5 py-4">
      <h2 :id="titleId" class="font-display text-2xl font-bold uppercase text-[var(--mh-text)]">
        {{ title }}
      </h2>
      <button
        type="button"
        class="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--mh-control-border)] text-[var(--mh-text)] hover:bg-[var(--mh-surface-alt)]"
        aria-label="Tutup dialog"
        @click="requestClose"
      >
        <i class="fa-solid fa-xmark" aria-hidden="true"></i>
      </button>
    </div>

    <div class="overflow-y-auto px-5 py-5">
      <slot />
    </div>
  </dialog>
</template>
