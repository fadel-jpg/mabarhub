<script setup>
defineProps({
  icon: {
    type: String,
    default: 'fa-solid fa-filter-circle-xmark',
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  actionLabel: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['action'])
</script>

<template>
  <div class="mh-card flex flex-col items-center justify-center rounded-md px-6 py-12 text-center">
    <div
      class="flex h-12 w-12 items-center justify-center rounded-md border border-[var(--mh-border)] bg-[var(--mh-surface-alt)] text-lg text-[var(--mh-muted)]"
      aria-hidden="true"
    >
      <i :class="icon"></i>
    </div>
    <h3 class="mt-4 font-display text-2xl font-bold uppercase text-[var(--mh-text)]">
      {{ title }}
    </h3>
    <p class="mt-1.5 max-w-md text-sm leading-relaxed text-[var(--mh-muted)]">
      {{ description }}
    </p>
    <button
      v-if="actionLabel"
      type="button"
      class="mh-btn-primary mt-5 inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-bold"
      @click="emit('action')"
    >
      <span>{{ actionLabel }}</span>
    </button>
  </div>
</template>
