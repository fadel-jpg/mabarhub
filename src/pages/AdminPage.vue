<script setup>
import { ref } from 'vue'
import { useMabarStore } from '@/composables/useMabarStore'
import PartyCard from '@/components/PartyCard.vue'
import TournamentFormModal from '@/components/TournamentFormModal.vue'
import ConfirmDeleteModal from '@/components/ConfirmDeleteModal.vue'
import EmptyState from '@/components/EmptyState.vue'

const {
  parties,
  openParties,
  closedOrExpiredParties,
  tournaments,
  togglePartyStatus,
  deleteParty,
  addTournament,
  updateTournament,
  deleteTournament,
  resetDemoData,
  showToast,
} = useMabarStore()

const activeTab = ref('tournaments') // 'tournaments' | 'parties'

// UC-08 Tournament Form Modal State
const tournamentModalOpen = ref(false)
const editingTournament = ref(null)

// UC-08 & UC-09 Delete Confirmation Modal State
const deleteModalOpen = ref(false)
const deleteTarget = ref(null) // { type: 'party' | 'tournament', item: Object }

function openNewTournamentModal() {
  editingTournament.value = null
  tournamentModalOpen.value = true
}

function openEditTournamentModal(tournament) {
  editingTournament.value = tournament
  tournamentModalOpen.value = true
}

function handleTournamentSaved({ id, payload }) {
  if (id) {
    updateTournament(id, payload)
    showToast(`Data turnamen "${payload.title}" berhasil diperbarui.`)
  } else {
    addTournament(payload)
    showToast(`Turnamen "${payload.title}" berhasil ditambahkan ke katalog publik.`)
  }
}

function requestDeleteParty(party) {
  deleteTarget.value = { type: 'party', item: party }
  deleteModalOpen.value = true
}

function requestDeleteTournament(tournament) {
  deleteTarget.value = { type: 'tournament', item: tournament }
  deleteModalOpen.value = true
}

function confirmDelete() {
  if (!deleteTarget.value) return
  if (deleteTarget.value.type === 'party') {
    deleteParty(deleteTarget.value.item.id)
  } else {
    deleteTournament(deleteTarget.value.item.id)
  }
  deleteModalOpen.value = false
  deleteTarget.value = null
}
</script>

<template>
  <div class="space-y-6">
    <!-- Admin Header -->
    <div class="flex flex-col gap-4 border-b border-[var(--mh-border)] pb-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p class="text-xs font-bold uppercase tracking-wider text-[var(--mh-accent)]">
          Aktor Pengelola Sistem (UC-08 &amp; UC-09)
        </p>
        <h1 class="mt-1 text-3xl font-extrabold uppercase text-[var(--mh-text)] sm:text-4xl">
          Panel Admin MabarHub
        </h1>
        <p class="mt-1 text-sm text-[var(--mh-muted)]">
          Kelola agenda turnamen lokal Kalimantan Timur dan moderasi postingan party yang melanggar aturan komunitas.
        </p>
      </div>

      <button
        type="button"
        class="mh-btn-secondary inline-flex shrink-0 items-center justify-center gap-2 rounded-md px-4 py-2.5 text-xs font-bold"
        @click="resetDemoData"
      >
        <i class="fa-solid fa-rotate-left" aria-hidden="true"></i>
        <span>Reset Data Demo</span>
      </button>
    </div>

    <!-- Real Store Summary Strip (Not invented metrics, directly reflects store) -->
    <dl class="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <div class="mh-card rounded-md p-4">
        <dt class="text-xs font-semibold uppercase tracking-wide text-[var(--mh-muted)]">Turnamen Terdaftar</dt>
        <dd class="font-display mt-1 text-3xl font-extrabold text-[var(--mh-gold)]">{{ tournaments.length }}</dd>
      </div>
      <div class="mh-card rounded-md p-4">
        <dt class="text-xs font-semibold uppercase tracking-wide text-[var(--mh-muted)]">Party Aktif di Feed</dt>
        <dd class="font-display mt-1 text-3xl font-extrabold text-[var(--mh-text)]">{{ openParties.length }}</dd>
      </div>
      <div class="mh-card rounded-md p-4">
        <dt class="text-xs font-semibold uppercase tracking-wide text-[var(--mh-muted)]">Party Penuh / Berakhir</dt>
        <dd class="font-display mt-1 text-3xl font-extrabold text-[var(--mh-muted)]">{{ closedOrExpiredParties.length }}</dd>
      </div>
    </dl>

    <!-- Accessible Tab Switcher -->
    <div
      role="tablist"
      aria-label="Bagian pengelolaan admin"
      class="flex flex-wrap gap-2 border-b border-[var(--mh-border)] pb-3"
    >
      <button
        id="tab-tournaments"
        type="button"
        role="tab"
        :aria-selected="activeTab === 'tournaments'"
        aria-controls="panel-tournaments"
        class="min-h-[44px] rounded-md border px-4 py-2 text-sm font-bold transition-colors"
        :class="
          activeTab === 'tournaments'
            ? 'border-[var(--mh-accent)] bg-[var(--mh-accent)] text-[var(--mh-accent-fg)]'
            : 'border-[var(--mh-control-border)] bg-[var(--mh-surface)] text-[var(--mh-text)] hover:bg-[var(--mh-surface-alt)]'
        "
        @click="activeTab = 'tournaments'"
      >
        <i class="fa-solid fa-trophy mr-2" aria-hidden="true"></i>
        Kelola Turnamen ({{ tournaments.length }})
      </button>

      <button
        id="tab-parties"
        type="button"
        role="tab"
        :aria-selected="activeTab === 'parties'"
        aria-controls="panel-parties"
        class="min-h-[44px] rounded-md border px-4 py-2 text-sm font-bold transition-colors"
        :class="
          activeTab === 'parties'
            ? 'border-[var(--mh-accent)] bg-[var(--mh-accent)] text-[var(--mh-accent-fg)]'
            : 'border-[var(--mh-control-border)] bg-[var(--mh-surface)] text-[var(--mh-text)] hover:bg-[var(--mh-surface-alt)]'
        "
        @click="activeTab = 'parties'"
      >
        <i class="fa-solid fa-shield-halved mr-2" aria-hidden="true"></i>
        Moderasi Party ({{ parties.length }})
      </button>
    </div>

    <!-- TAB 1: Kelola Data Turnamen (UC-08, layout flex/grid responsif) -->
    <section
      v-if="activeTab === 'tournaments'"
      id="panel-tournaments"
      role="tabpanel"
      aria-labelledby="tab-tournaments"
      class="space-y-4"
    >
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 class="text-2xl font-bold uppercase text-[var(--mh-text)]">Daftar Agenda Turnamen</h2>
        <button
          type="button"
          class="mh-btn-primary inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-bold"
          @click="openNewTournamentModal"
        >
          <i class="fa-solid fa-plus" aria-hidden="true"></i>
          <span>Tambah Turnamen Baru</span>
        </button>
      </div>

      <div v-if="tournaments.length > 0" class="space-y-3">
        <article
          v-for="item in tournaments"
          :key="item.id"
          class="mh-card flex flex-col gap-4 rounded-md p-4 lg:flex-row lg:items-center lg:justify-between"
        >
          <div class="min-w-0 space-y-1">
            <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase">
              <span class="text-[var(--mh-accent)]">{{ item.region }}</span>
              <span class="text-[var(--mh-muted)]">{{ item.mode }} &middot; {{ item.format }}</span>
              <span class="text-[var(--mh-gold)]">{{ item.prizePool }}</span>
            </div>
            <h3 class="text-base font-bold text-[var(--mh-text)]">{{ item.title }}</h3>
            <p class="text-xs text-[var(--mh-muted)]">
              {{ item.dateDisplay }} &middot; {{ item.location }} &middot; {{ item.registeredTeams }}/{{ item.maxTeams }} Tim
            </p>
          </div>

          <div class="flex flex-wrap gap-2">
            <RouterLink
              :to="`/turnamen/${item.id}`"
              class="mh-btn-secondary inline-flex items-center justify-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold"
            >
              <i class="fa-regular fa-eye" aria-hidden="true"></i>
              <span>Lihat</span>
            </RouterLink>

            <button
              type="button"
              class="mh-btn-secondary inline-flex items-center justify-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold"
              @click="openEditTournamentModal(item)"
            >
              <i class="fa-regular fa-pen-to-square" aria-hidden="true"></i>
              <span>Edit</span>
            </button>

            <button
              type="button"
              class="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md border border-[var(--mh-danger)] bg-[var(--mh-danger-soft)] px-3.5 py-2 text-xs font-bold text-[var(--mh-danger)] hover:opacity-90"
              @click="requestDeleteTournament(item)"
            >
              <i class="fa-solid fa-trash-can" aria-hidden="true"></i>
              <span>Hapus</span>
            </button>
          </div>
        </article>
      </div>

      <EmptyState
        v-else
        icon="fa-solid fa-trophy"
        title="Daftar Turnamen Kosong"
        description="Belum ada data turnamen yang tersimpan. Klik tombol di bawah untuk menambahkan agenda turnamen lokal baru."
        action-label="Tambah Turnamen Baru"
        @action="openNewTournamentModal"
      />
    </section>

    <!-- TAB 2: Moderasi Postingan Party (UC-09) -->
    <section
      v-else
      id="panel-parties"
      role="tabpanel"
      aria-labelledby="tab-parties"
      class="space-y-4"
    >
      <div>
        <h2 class="text-2xl font-bold uppercase text-[var(--mh-text)]">Moderasi Postingan Party</h2>
        <p class="mt-1 text-sm text-[var(--mh-muted)]">
          Hapus kartu party yang mengandung spam, teks tidak pantas, atau kontak palsu. Penghapusan langsung berlaku di feed publik.
        </p>
      </div>

      <div v-if="parties.length > 0" class="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        <PartyCard
          v-for="party in parties"
          :key="party.id"
          :party="party"
          :admin-mode="true"
          @toggle-status="togglePartyStatus"
          @request-delete="requestDeleteParty"
        />
      </div>

      <EmptyState
        v-else
        icon="fa-solid fa-shield-check"
        title="Tidak Ada Postingan Party"
        description="Semua postingan party sudah bersih atau dihapus. Kamu bisa mengembalikan data awal lewat tombol Reset Data Demo."
        action-label="Reset Data Demo"
        @action="resetDemoData"
      />
    </section>

    <!-- Modals -->
    <TournamentFormModal
      :open="tournamentModalOpen"
      :editing-tournament="editingTournament"
      @close="tournamentModalOpen = false"
      @saved="handleTournamentSaved"
    />

    <ConfirmDeleteModal
      :open="deleteModalOpen"
      :title="deleteTarget?.type === 'party' ? 'Hapus Postingan Party' : 'Hapus Data Turnamen'"
      :message="
        deleteTarget?.type === 'party'
          ? 'Apakah Anda yakin ingin menghapus postingan ini?'
          : 'Apakah Anda yakin ingin menghapus agenda turnamen ini dari katalog publik?'
      "
      :target-label="deleteTarget?.type === 'party' ? `${deleteTarget.item.ign} (${deleteTarget.item.rank})` : deleteTarget?.item?.title"
      @close="deleteModalOpen = false"
      @confirm="confirmDelete"
    />
  </div>
</template>
