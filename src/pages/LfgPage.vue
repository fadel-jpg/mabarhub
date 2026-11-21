<script setup>
import { ref, computed, inject } from 'vue'
import { useMabarStore } from '@/composables/useMabarStore'
import PartyFilterBar from '@/components/PartyFilterBar.vue'
import PartyCard from '@/components/PartyCard.vue'
import EmptyState from '@/components/EmptyState.vue'

const { parties, getEffectiveStatus, togglePartyStatus } = useMabarStore()
const openCreatePartyModal = inject('openCreatePartyModal')
const openDiscordModal = inject('openDiscordModal')

const searchQuery = ref('')
const selectedRole = ref('Semua')
const selectedRank = ref('Semua')
const selectedStatus = ref('open')

const hasActiveFilter = computed(
  () =>
    searchQuery.value.trim() !== '' ||
    selectedRole.value !== 'Semua' ||
    selectedRank.value !== 'Semua' ||
    selectedStatus.value !== 'open'
)

const filteredParties = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return parties.value.filter((party) => {
    const status = getEffectiveStatus(party)
    if (selectedStatus.value === 'open' && status !== 'open') return false
    if (selectedRole.value !== 'Semua' && !party.rolesNeeded.includes(selectedRole.value)) return false
    if (selectedRank.value !== 'Semua' && party.rank !== selectedRank.value) return false
    if (q) {
      const hay = `${party.ign} ${party.notes} ${party.rank} ${party.rolesNeeded.join(' ')} ${party.discord}`.toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })
})

function resetFilters() {
  searchQuery.value = ''
  selectedRole.value = 'Semua'
  selectedRank.value = 'Semua'
  selectedStatus.value = 'open'
}
</script>

<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="flex flex-col gap-4 border-b border-[var(--mh-border)] pb-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 class="text-3xl font-extrabold uppercase text-[var(--mh-text)] sm:text-4xl">
          Cari Rekan Mabar (LFG)
        </h1>
        <p class="mt-1 text-sm text-[var(--mh-muted)]">
          Saring kartu party berdasarkan lane kosong dan tier bintang Immortal agar komposisi tim seimbang.
        </p>
      </div>

      <button
        type="button"
        class="mh-btn-primary inline-flex shrink-0 items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-bold"
        @click="openCreatePartyModal"
      >
        <i class="fa-solid fa-plus" aria-hidden="true"></i>
        <span>Buat Party / Buka Slot</span>
      </button>
    </div>

    <!-- Filter Controls (UC-02) -->
    <PartyFilterBar
      v-model:search-query="searchQuery"
      v-model:selected-role="selectedRole"
      v-model:selected-rank="selectedRank"
      v-model:selected-status="selectedStatus"
      :total-count="filteredParties.length"
      :has-active-filter="hasActiveFilter"
      @reset="resetFilters"
    />

    <!-- Party Cards Grid (UC-01, UC-04, UC-05) -->
    <div
      v-if="filteredParties.length > 0"
      class="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
    >
      <PartyCard
        v-for="party in filteredParties"
        :key="party.id"
        :party="party"
        @contact-discord="openDiscordModal"
        @toggle-status="togglePartyStatus"
      />
    </div>

    <!-- Empty State (R-27) -->
    <EmptyState
      v-else
      icon="fa-solid fa-filter-circle-xmark"
      title="Tidak Ada Party yang Cocok"
      description="Belum ada slot party yang sesuai dengan kombinasi role, rank, atau kata kunci yang kamu pilih. Reset filter atau buka slot party baru sebagai IGL."
      :action-label="hasActiveFilter ? 'Reset Semua Filter' : 'Buka Slot Party Baru'"
      @action="hasActiveFilter ? resetFilters() : openCreatePartyModal()"
    />
  </div>
</template>
