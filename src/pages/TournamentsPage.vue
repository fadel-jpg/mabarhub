<script setup>
import { ref, computed } from 'vue'
import { TOURNAMENT_REGIONS } from '@/data/dummyData'
import { useMabarStore } from '@/composables/useMabarStore'
import TournamentCard from '@/components/TournamentCard.vue'
import EmptyState from '@/components/EmptyState.vue'

const { tournaments } = useMabarStore()

const searchQuery = ref('')
const selectedRegion = ref('Semua')
const selectedMode = ref('Semua')

const hasFilter = computed(
  () =>
    searchQuery.value.trim() !== '' ||
    selectedRegion.value !== 'Semua' ||
    selectedMode.value !== 'Semua'
)

const filteredTournaments = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return tournaments.value.filter((item) => {
    if (selectedRegion.value !== 'Semua' && item.region !== selectedRegion.value) return false
    if (selectedMode.value !== 'Semua' && item.mode !== selectedMode.value) return false
    if (q) {
      const hay = `${item.title} ${item.location} ${item.organizer} ${item.format}`.toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })
})

function resetFilters() {
  searchQuery.value = ''
  selectedRegion.value = 'Semua'
  selectedMode.value = 'Semua'
}
</script>

<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col gap-4 border-b border-[var(--mh-border)] pb-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 class="text-3xl font-extrabold uppercase text-[var(--mh-text)] sm:text-4xl">
          Agenda Turnamen MLBB Kaltim
        </h1>
        <p class="mt-1 text-sm text-[var(--mh-muted)]">
          Daftar kompetisi komunitas, turnamen kedai kopi, dan lomba antar kampus di Balikpapan, Samarinda, dan regional Kalimantan Timur.
        </p>
      </div>

      <RouterLink
        to="/admin"
        class="mh-btn-secondary inline-flex shrink-0 items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold"
      >
        <i class="fa-solid fa-sliders" aria-hidden="true"></i>
        <span>Kelola di Panel Admin</span>
      </RouterLink>
    </div>

    <!-- Filter Bar -->
    <section aria-label="Filter agenda turnamen" class="mh-card rounded-md p-4 sm:p-5">
      <div class="grid grid-cols-1 gap-4 md:grid-cols-12">
        <div class="md:col-span-6">
          <label for="tour-search" class="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--mh-muted)]">
            Cari Nama Turnamen atau Lokasi Venue
          </label>
          <div class="relative">
            <i
              class="fa-solid fa-magnifying-glass pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-[var(--mh-muted)]"
              aria-hidden="true"
            ></i>
            <input
              id="tour-search"
              v-model="searchQuery"
              type="search"
              class="mh-input !pl-9 text-sm"
              placeholder="Misal: Grand City, ITK, Kopi Tepian, BO3..."
            />
          </div>
        </div>

        <div class="md:col-span-3">
          <label for="tour-mode-filter" class="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--mh-muted)]">
            Mode
          </label>
          <select id="tour-mode-filter" v-model="selectedMode" class="mh-input text-sm">
            <option value="Semua">Semua Mode</option>
            <option value="Offline">Offline (Venue)</option>
            <option value="Online">Online</option>
          </select>
        </div>

        <div class="flex items-end md:col-span-3">
          <div class="flex w-full items-center justify-between gap-2 text-xs text-[var(--mh-muted)]">
            <span><strong class="text-[var(--mh-text)]">{{ filteredTournaments.length }}</strong> turnamen</span>
            <button
              v-if="hasFilter"
              type="button"
              class="min-h-[44px] px-2 font-bold text-[var(--mh-accent)] underline"
              @click="resetFilters"
            >
              Reset Filter
            </button>
          </div>
        </div>
      </div>

      <div class="mt-4 flex flex-wrap gap-2 border-t border-[var(--mh-border)] pt-4" role="group" aria-label="Filter wilayah">
        <button
          type="button"
          class="min-h-[44px] rounded-md border px-3.5 text-xs font-bold transition-colors"
          :class="
            selectedRegion === 'Semua'
              ? 'border-[var(--mh-accent)] bg-[var(--mh-accent)] text-[var(--mh-accent-fg)]'
              : 'border-[var(--mh-control-border)] bg-[var(--mh-surface-alt)] text-[var(--mh-text)] hover:border-[var(--mh-accent)]'
          "
          :aria-pressed="selectedRegion === 'Semua'"
          @click="selectedRegion = 'Semua'"
        >
          Semua Wilayah
        </button>

        <button
          v-for="region in TOURNAMENT_REGIONS"
          :key="region"
          type="button"
          class="min-h-[44px] rounded-md border px-3.5 text-xs font-bold transition-colors"
          :class="
            selectedRegion === region
              ? 'border-[var(--mh-accent)] bg-[var(--mh-accent)] text-[var(--mh-accent-fg)]'
              : 'border-[var(--mh-control-border)] bg-[var(--mh-surface-alt)] text-[var(--mh-text)] hover:border-[var(--mh-accent)]'
          "
          :aria-pressed="selectedRegion === region"
          @click="selectedRegion = region"
        >
          {{ region }}
        </button>
      </div>
    </section>

    <!-- Tournament Catalog Grid (v-for, UC-06) -->
    <div
      v-if="filteredTournaments.length > 0"
      class="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
    >
      <TournamentCard
        v-for="item in filteredTournaments"
        :key="item.id"
        :tournament="item"
      />
    </div>

    <EmptyState
      v-else
      icon="fa-solid fa-trophy"
      title="Turnamen Tidak Ditemukan"
      description="Belum ada jadwal turnamen yang cocok dengan filter wilayah atau kata kunci pencarianmu."
      action-label="Tampilkan Semua Turnamen"
      @action="resetFilters"
    />
  </div>
</template>
