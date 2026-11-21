<script setup>
import { computed } from 'vue'
import { isHighRank } from '@/data/dummyData'
import { useMabarStore } from '@/composables/useMabarStore'
import RoleSlotBar from '@/components/RoleSlotBar.vue'

const props = defineProps({
  party: {
    type: Object,
    required: true,
  },
  adminMode: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['contact-discord', 'toggle-status', 'request-delete'])

const { getEffectiveStatus, getRemainingTimeLabel } = useMabarStore()

const effectiveStatus = computed(() => getEffectiveStatus(props.party))
const isOpen = computed(() => effectiveStatus.value === 'open')
const remainingLabel = computed(() => getRemainingTimeLabel(props.party))
const remainingSlots = computed(() => Math.max(0, props.party.maxSlots - props.party.filledSlots))
const highRank = computed(() => isHighRank(props.party.rank))

const initials = computed(() => {
  const clean = (props.party.ign || 'MH').trim()
  return clean.slice(0, 2).toUpperCase()
})
</script>

<template>
  <article
    class="mh-card flex flex-col justify-between rounded-md p-4 sm:p-5"
    :class="!isOpen ? 'opacity-80' : ''"
  >
    <div>
      <!-- Top Row: Monogram + IGN + Rank + Slot Counter -->
      <div class="flex items-start justify-between gap-3">
        <div class="flex min-w-0 items-center gap-3">
          <div
            class="font-display flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-[var(--mh-border)] bg-[var(--mh-surface-alt)] text-lg font-bold text-[var(--mh-text)]"
            aria-hidden="true"
          >
            {{ initials }}
          </div>
          <div class="min-w-0">
            <h3 class="truncate text-base font-bold text-[var(--mh-text)]">
              {{ party.ign }}
            </h3>
            <div class="mt-1 flex flex-wrap items-center gap-1.5">
              <span
                class="inline-flex items-center gap-1 rounded-sm border px-2 py-0.5 text-xs font-bold"
                :class="
                  highRank
                    ? 'border-[var(--mh-gold)] bg-[var(--mh-gold-soft)] text-[var(--mh-gold)]'
                    : 'border-[var(--mh-border)] bg-[var(--mh-surface-alt)] text-[var(--mh-text)]'
                "
              >
                <i v-if="highRank" class="fa-solid fa-trophy text-[10px]" aria-hidden="true"></i>
                <span>{{ party.rank }}</span>
              </span>
            </div>
          </div>
        </div>

        <div class="shrink-0 text-right">
          <div class="font-display text-2xl font-extrabold leading-none text-[var(--mh-text)]">
            {{ party.filledSlots }}/{{ party.maxSlots }}
          </div>
          <div
            class="mt-1 text-xs font-semibold"
            :class="isOpen ? 'text-[var(--mh-accent)]' : 'text-[var(--mh-muted)]'"
          >
            {{ isOpen ? `Sisa ${remainingSlots} slot` : effectiveStatus === 'expired' ? 'Kedaluwarsa' : 'Slot Penuh' }}
          </div>
        </div>
      </div>

      <!-- 5-Role Visual Composition -->
      <div class="mt-4">
        <RoleSlotBar :roles-needed="party.rolesNeeded" :closed="!isOpen" />
      </div>

      <!-- Optional Notes -->
      <p class="mt-3.5 text-sm leading-relaxed text-[var(--mh-muted)]">
        {{ party.notes || 'Tidak ada catatan tambahan. Hubungi IGL lewat Discord untuk cek kecocokan.' }}
      </p>
    </div>

    <!-- Footer Metadata & Actions -->
    <div class="mt-4 border-t border-[var(--mh-border)] pt-3.5">
      <div class="flex items-center justify-between gap-2 text-xs text-[var(--mh-muted)]">
        <span class="inline-flex items-center gap-1.5 font-medium">
          <i
            :class="isOpen ? 'fa-regular fa-clock text-[var(--mh-success)]' : 'fa-solid fa-circle-check text-[var(--mh-muted)]'"
            aria-hidden="true"
          ></i>
          <span>{{ remainingLabel }}</span>
        </span>
        <span class="truncate font-mono text-xs text-[var(--mh-muted)]" :title="party.discord">
          <i class="fa-brands fa-discord mr-1" aria-hidden="true"></i>{{ party.discord }}
        </span>
      </div>

      <div class="mt-3 flex flex-wrap gap-2">
        <button
          v-if="!adminMode"
          type="button"
          class="mh-btn-primary flex flex-1 items-center justify-center gap-2 rounded-md px-3.5 py-2 text-sm font-bold"
          :disabled="!isOpen"
          @click="emit('contact-discord', party)"
        >
          <i class="fa-brands fa-discord" aria-hidden="true"></i>
          <span>{{ isOpen ? 'Hubungi via Discord' : 'Slot Ditutup' }}</span>
        </button>

        <button
          type="button"
          class="mh-btn-secondary inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-2 text-xs font-semibold"
          :class="adminMode ? 'flex-1' : ''"
          @click="emit('toggle-status', party.id)"
        >
          <i :class="isOpen ? 'fa-solid fa-lock' : 'fa-solid fa-lock-open'" aria-hidden="true"></i>
          <span>{{ isOpen ? 'Tutup Slot' : 'Buka Lagi' }}</span>
        </button>

        <button
          v-if="adminMode"
          type="button"
          class="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-md border border-[var(--mh-danger)] bg-[var(--mh-danger-soft)] px-3 py-2 text-xs font-bold text-[var(--mh-danger)] transition hover:opacity-90"
          @click="emit('request-delete', party)"
        >
          <i class="fa-solid fa-trash-can" aria-hidden="true"></i>
          <span>Hapus Postingan</span>
        </button>
      </div>
    </div>
  </article>
</template>
