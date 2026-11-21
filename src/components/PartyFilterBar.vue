<script setup>
import { MLBB_ROLES, RANK_TIERS } from '@/data/dummyData'

defineProps({
  searchQuery: { type: String, default: '' },
  selectedRole: { type: String, default: 'Semua' },
  selectedRank: { type: String, default: 'Semua' },
  selectedStatus: { type: String, default: 'open' },
  totalCount: { type: Number, default: 0 },
  hasActiveFilter: { type: Boolean, default: false },
})

const emit = defineEmits([
  'update:searchQuery',
  'update:selectedRole',
  'update:selectedRank',
  'update:selectedStatus',
  'reset',
])
</script>

<template>
  <section
    aria-label="Filter kartu party"
    class="mh-card rounded-md p-4 sm:p-5"
  >
    <div class="grid grid-cols-1 gap-4 md:grid-cols-12">
      <!-- Search Input -->
      <div class="md:col-span-5">
        <label for="lfg-search" class="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--mh-muted)]">
          Cari IGN atau Catatan
        </label>
        <div class="relative">
          <i
            class="fa-solid fa-magnifying-glass pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-[var(--mh-muted)]"
            aria-hidden="true"
          ></i>
          <input
            id="lfg-search"
            type="search"
            class="mh-input !pl-9 text-sm"
            placeholder="Misal: Roam, ITK, scrim, Benzz..."
            :value="searchQuery"
            @input="emit('update:searchQuery', $event.target.value)"
          />
        </div>
      </div>

      <!-- Rank Dropdown -->
      <div class="md:col-span-4">
        <label for="lfg-rank-filter" class="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--mh-muted)]">
          Bracket Rank / Bintang
        </label>
        <select
          id="lfg-rank-filter"
          class="mh-input text-sm"
          :value="selectedRank"
          @change="emit('update:selectedRank', $event.target.value)"
        >
          <option value="Semua">Semua Tier Rank</option>
          <option v-for="tier in RANK_TIERS" :key="tier" :value="tier">
            {{ tier }}
          </option>
        </select>
      </div>

      <!-- Status Toggle -->
      <div class="md:col-span-3">
        <span class="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--mh-muted)]">
          Status Slot
        </span>
        <div class="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            class="min-h-[44px] rounded-md border px-3 text-xs font-bold transition-colors"
            :class="
              selectedStatus === 'open'
                ? 'border-[var(--mh-accent)] bg-[var(--mh-accent-soft)] text-[var(--mh-accent)]'
                : 'border-[var(--mh-control-border)] bg-[var(--mh-surface-alt)] text-[var(--mh-muted)] hover:text-[var(--mh-text)]'
            "
            :aria-pressed="selectedStatus === 'open'"
            @click="emit('update:selectedStatus', 'open')"
          >
            Aktif
          </button>
          <button
            type="button"
            class="min-h-[44px] rounded-md border px-3 text-xs font-bold transition-colors"
            :class="
              selectedStatus === 'all'
                ? 'border-[var(--mh-accent)] bg-[var(--mh-accent-soft)] text-[var(--mh-accent)]'
                : 'border-[var(--mh-control-border)] bg-[var(--mh-surface-alt)] text-[var(--mh-muted)] hover:text-[var(--mh-text)]'
            "
            :aria-pressed="selectedStatus === 'all'"
            @click="emit('update:selectedStatus', 'all')"
          >
            Semua
          </button>
        </div>
      </div>
    </div>

    <!-- Role Selector Row -->
    <div class="mt-4 border-t border-[var(--mh-border)] pt-4">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div class="flex flex-wrap items-center gap-2" role="group" aria-label="Filter berdasarkan role">
          <button
            type="button"
            class="min-h-[44px] rounded-md border px-3.5 text-xs font-bold transition-colors"
            :class="
              selectedRole === 'Semua'
                ? 'border-[var(--mh-accent)] bg-[var(--mh-accent)] text-[var(--mh-accent-fg)]'
                : 'border-[var(--mh-control-border)] bg-[var(--mh-surface-alt)] text-[var(--mh-text)] hover:border-[var(--mh-accent)]'
            "
            :aria-pressed="selectedRole === 'Semua'"
            @click="emit('update:selectedRole', 'Semua')"
          >
            Semua Role
          </button>

          <button
            v-for="role in MLBB_ROLES"
            :key="role.id"
            type="button"
            class="min-h-[44px] rounded-md border px-3.5 text-xs font-bold transition-colors"
            :class="
              selectedRole === role.id
                ? 'border-[var(--mh-accent)] bg-[var(--mh-accent)] text-[var(--mh-accent-fg)]'
                : 'border-[var(--mh-control-border)] bg-[var(--mh-surface-alt)] text-[var(--mh-text)] hover:border-[var(--mh-accent)]'
            "
            :aria-pressed="selectedRole === role.id"
            @click="emit('update:selectedRole', role.id)"
          >
            {{ role.label }}
          </button>
        </div>

        <div class="flex items-center justify-between gap-3 sm:justify-end">
          <span class="text-xs font-medium text-[var(--mh-muted)]">
            Menampilkan <strong class="text-[var(--mh-text)]">{{ totalCount }}</strong> party
          </span>
          <button
            v-if="hasActiveFilter"
            type="button"
            class="min-h-[44px] rounded-md px-3 text-xs font-bold text-[var(--mh-accent)] underline hover:opacity-85"
            @click="emit('reset')"
          >
            Reset Filter
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
