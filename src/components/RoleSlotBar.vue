<script setup>
import { MLBB_ROLES } from '@/data/dummyData'

const props = defineProps({
  rolesNeeded: {
    type: Array,
    default: () => [],
  },
  closed: {
    type: Boolean,
    default: false,
  },
})

function isNeeded(roleId) {
  return !props.closed && props.rolesNeeded.includes(roleId)
}
</script>

<template>
  <div aria-label="Komposisi slot 5 role MLBB">
    <div class="mb-1.5 flex items-center justify-between text-xs text-[var(--mh-muted)]">
      <span>Komposisi Role Tim</span>
      <span v-if="!closed" class="font-semibold text-[var(--mh-accent)]">
        Dicari: {{ rolesNeeded.join(', ') }}
      </span>
      <span v-else class="font-semibold text-[var(--mh-muted)]">Semua slot terisi</span>
    </div>

    <div class="grid grid-cols-5 gap-1.5">
      <div
        v-for="role in MLBB_ROLES"
        :key="role.id"
        class="flex flex-col items-center justify-center rounded-sm border px-1 py-2 text-center"
        :class="
          isNeeded(role.id)
            ? 'border-[var(--mh-accent)] bg-[var(--mh-accent-soft)] text-[var(--mh-accent)]'
            : 'border-[var(--mh-border)] bg-[var(--mh-surface-alt)] text-[var(--mh-muted)]'
        "
        :title="isNeeded(role.id) ? `${role.label}: Slot terbuka` : `${role.label}: Sudah terisi`"
      >
        <span class="text-xs font-bold tracking-wide">{{ role.short }}</span>
        <span class="mt-0.5 text-[10px] font-semibold uppercase">
          {{ isNeeded(role.id) ? 'Kosong' : 'Terisi' }}
        </span>
      </div>
    </div>
  </div>
</template>
