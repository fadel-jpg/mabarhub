<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useMabarStore } from '@/composables/useMabarStore'
import TournamentPoster from '@/components/TournamentPoster.vue'
import EmptyState from '@/components/EmptyState.vue'

const route = useRoute()
const router = useRouter()
const { getTournamentById } = useMabarStore()

const tournament = computed(() => getTournamentById(route.params.id))

const fillPercent = computed(() => {
  if (!tournament.value || !tournament.value.maxTeams) return 0
  return Math.min(100, Math.round((tournament.value.registeredTeams / tournament.value.maxTeams) * 100))
})

const isFull = computed(() => {
  if (!tournament.value) return false
  return tournament.value.registeredTeams >= tournament.value.maxTeams
})
</script>

<template>
  <div class="space-y-6">
    <div>
      <RouterLink
        to="/turnamen"
        class="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-[var(--mh-accent)] hover:underline"
      >
        <i class="fa-solid fa-arrow-left" aria-hidden="true"></i>
        <span>Kembali ke Katalog Turnamen</span>
      </RouterLink>
    </div>

    <!-- Valid Tournament Detail (UC-07) -->
    <div v-if="tournament" class="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
      <!-- Left: Poster -->
      <div class="lg:col-span-5">
        <TournamentPoster :tournament="tournament" :compact="false" />
      </div>

      <!-- Right: Structured Specification Sheet -->
      <div class="mh-card rounded-md p-5 sm:p-6 lg:col-span-7">
        <div class="flex flex-wrap items-center gap-2">
          <span
            class="inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 text-xs font-bold uppercase"
            :class="
              isFull
                ? 'border-[var(--mh-danger)] bg-[var(--mh-danger-soft)] text-[var(--mh-danger)]'
                : 'border-[var(--mh-success)] bg-[var(--mh-success-soft)] text-[var(--mh-success)]'
            "
          >
            <i :class="isFull ? 'fa-solid fa-ban' : 'fa-solid fa-circle-check'" aria-hidden="true"></i>
            <span>{{ isFull ? 'Kuota Penuh' : 'Pendaftaran Terbuka' }}</span>
          </span>
          <span class="rounded-sm border border-[var(--mh-border)] bg-[var(--mh-surface-alt)] px-2.5 py-1 text-xs font-semibold text-[var(--mh-muted)]">
            {{ tournament.region }} &middot; {{ tournament.mode }}
          </span>
        </div>

        <h1 class="mt-3 text-3xl font-extrabold uppercase leading-tight text-[var(--mh-text)] sm:text-4xl">
          {{ tournament.title }}
        </h1>
        <p class="mt-1 text-sm text-[var(--mh-muted)]">
          Diselenggarakan oleh <strong class="text-[var(--mh-text)]">{{ tournament.organizer }}</strong>
        </p>

        <!-- Key Spec List -->
        <dl class="mt-5 divide-y divide-[var(--mh-border)] border-y border-[var(--mh-border)] text-sm">
          <div class="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center">
            <dt class="text-[var(--mh-muted)]">Tanggal Pelaksanaan</dt>
            <dd class="font-semibold text-[var(--mh-text)]">{{ tournament.dateDisplay }}</dd>
          </div>
          <div class="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center">
            <dt class="text-[var(--mh-muted)]">Lokasi Venue</dt>
            <dd class="font-semibold text-[var(--mh-text)]">{{ tournament.location }}</dd>
          </div>
          <div class="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center">
            <dt class="text-[var(--mh-muted)]">Format Pertandingan</dt>
            <dd class="font-semibold text-[var(--mh-text)]">{{ tournament.format }}</dd>
          </div>
          <div class="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center">
            <dt class="text-[var(--mh-muted)]">Biaya Pendaftaran</dt>
            <dd class="font-semibold text-[var(--mh-text)]">{{ tournament.entryFee }}</dd>
          </div>
          <div class="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center">
            <dt class="text-[var(--mh-muted)]">Total Prize Pool</dt>
            <dd class="font-display text-2xl font-extrabold text-[var(--mh-gold)]">{{ tournament.prizePool }}</dd>
          </div>
        </dl>

        <!-- Team Slot Progress -->
        <div class="mt-5">
          <div class="mb-1.5 flex items-center justify-between text-xs font-semibold">
            <span class="text-[var(--mh-muted)]">Slot Tim Terdaftar</span>
            <span class="text-[var(--mh-text)]">{{ tournament.registeredTeams }} / {{ tournament.maxTeams }} Tim ({{ fillPercent }}%)</span>
          </div>
          <div
            class="h-2.5 w-full overflow-hidden rounded-sm bg-[var(--mh-surface-alt)]"
            role="progressbar"
            :aria-valuenow="tournament.registeredTeams"
            aria-valuemin="0"
            :aria-valuemax="tournament.maxTeams"
            aria-label="Persentase slot tim terdaftar"
          >
            <div
              class="h-full transition-all duration-300"
              :style="{ width: `${fillPercent}%`, backgroundColor: isFull ? 'var(--mh-danger)' : 'var(--mh-accent)' }"
            ></div>
          </div>
        </div>

        <!-- Description -->
        <div class="mt-5">
          <h2 class="text-lg font-bold uppercase text-[var(--mh-text)]">Informasi &amp; Ketentuan</h2>
          <p class="mt-1.5 text-sm leading-relaxed text-[var(--mh-muted)]">
            {{ tournament.description || 'Hubungi panitia penyelenggara untuk detail jadwal Technical Meeting dan aturan pertandingan.' }}
          </p>
        </div>

        <!-- Action CTA (External organizer registration per brief Batasan Sistem) -->
        <div class="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            :href="tournament.registerUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="mh-btn-primary inline-flex flex-1 items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-bold"
          >
            <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
            <span>Daftar via Kontak Panitia</span>
          </a>

          <RouterLink
            to="/lfg"
            class="mh-btn-secondary inline-flex items-center justify-center gap-2 rounded-md px-4 py-3 text-sm font-semibold"
          >
            <i class="fa-solid fa-users" aria-hidden="true"></i>
            <span>Cari Sisa Anggota Tim</span>
          </RouterLink>
        </div>

        <p class="mt-3 text-xs text-[var(--mh-muted)]">
          Catatan: MabarHub tidak memproses pembayaran secara langsung. Seluruh transaksi dan verifikasi slot dilakukan melalui panitia resmi di tautan atas.
        </p>
      </div>
    </div>

    <!-- Error State for unknown dynamic route ID (R-27) -->
    <EmptyState
      v-else
      icon="fa-solid fa-circle-exclamation"
      title="Turnamen Tidak Ditemukan"
      :description="`Agenda turnamen dengan ID '${route.params.id}' tidak ditemukan atau sudah dihapus oleh Admin.`"
      action-label="Kembali ke Katalog Turnamen"
      @action="router.push('/turnamen')"
    />
  </div>
</template>
