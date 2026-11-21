<script setup>
import BaseModal from '@/components/BaseModal.vue'

defineProps({
  open: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    default: 'Konfirmasi Hapus',
  },
  message: {
    type: String,
    default: 'Apakah Anda yakin ingin menghapus postingan ini?',
  },
  targetLabel: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['close', 'confirm'])
</script>

<template>
  <BaseModal
    :open="open"
    :title="title"
    title-id="confirm-delete-modal-title"
    @close="emit('close')"
  >
    <div class="space-y-4">
      <div class="flex items-start gap-3 rounded-md border border-[var(--mh-danger)] bg-[var(--mh-danger-soft)] p-4">
        <i class="fa-solid fa-triangle-exclamation mt-0.5 text-lg text-[var(--mh-danger)]" aria-hidden="true"></i>
        <div class="text-sm">
          <p class="font-semibold text-[var(--mh-text)]">{{ message }}</p>
          <p v-if="targetLabel" class="mt-1 text-xs text-[var(--mh-muted)]">
            Target: <strong class="text-[var(--mh-text)]">{{ targetLabel }}</strong>
          </p>
        </div>
      </div>

      <div class="flex flex-wrap justify-end gap-2 pt-2">
        <!-- Safe action receives autofocus per modern-web-guidance: dialog -->
        <button
          type="button"
          autofocus
          class="mh-btn-secondary rounded-md px-4 py-2 text-sm font-semibold"
          @click="emit('close')"
        >
          Batal
        </button>
        <button
          type="button"
          class="min-h-[44px] rounded-md bg-[var(--mh-danger)] px-5 py-2 text-sm font-bold text-white transition hover:opacity-90"
          @click="emit('confirm')"
        >
          Ya, Hapus
        </button>
      </div>
    </div>
  </BaseModal>
</template>
