<script setup>
import { computed, inject } from 'vue'
import { useMabarStore } from '@/composables/useMabarStore'
import PartyCard from '@/components/PartyCard.vue'
import TournamentPoster from '@/components/TournamentPoster.vue'
import EmptyState from '@/components/EmptyState.vue'

const { openParties, tournaments, togglePartyStatus } = useMabarStore()
const openCreatePartyModal = inject('openCreatePartyModal')
const openDiscordModal = inject('openDiscordModal')

const featuredParty = computed(() => openParties.value[0] || null)
const previewParties = computed(() => openParties.value.slice(0, 3))
const upcomingTournaments = computed(() => tournaments.value.slice(0, 2))
</script>

<template>
  <div class="space-y-12 sm:space-y-16">
    <!-- Section 1: Asymmetric Split Hero (RHYTHM 2, One Focal Point) -->
    <section class="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
      <div class="lg:col-span-7">
        <p class="text-xs font-bold uppercase tracking-wider text-[var(--mh-accent)]">
          Komunitas MLBB Balikpapan &amp; Kalimantan Timur
        </p>

        <h1 class="mt-2 text-4xl font-extrabold uppercase leading-[1.05] text-[var(--mh-text)] sm:text-5xl lg:text-6xl">
          Cari Party MLBB Tanpa Tabrakan Role dan Pantau Turnamen Lokal
        </h1>

        <p class="mt-4 max-w-xl text-base leading-relaxed text-[var(--mh-muted)]">
          Saring rekan mabar berdasarkan lane kosong dan bracket bintang Immortal (100-199 sampai 500++), lalu lanjut verifikasi tangkapan layar rank dan voice chat langsung di Discord.
        </p>

        <div class="mt-6 flex flex-wrap gap-3">
          <RouterLink
            to="/lfg"
            class="mh-btn-primary inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-bold"
          >
            <i class="fa-solid fa-users-viewfinder" aria-hidden="true"></i>
            <span>Cari Rekan Mabar</span>
          </RouterLink>

          <button
            type="button"
            class="mh-btn-secondary inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-bold"
            @click="openCreatePartyModal"
          >
            <i class="fa-solid fa-plus" aria-hidden="true"></i>
            <span>Buka Slot Party</span>
          </button>
        </div>

        <!-- Live Real Counts from Store (R-17: 100% real reactive data, zero invented numbers) -->
        <dl class="mt-8 grid max-w-lg grid-cols-2 gap-4 border-t border-[var(--mh-border)] pt-5">
          <div>
            <dt class="text-xs font-semibold uppercase tracking-wide text-[var(--mh-muted)]">
              Party Aktif Saat Ini
            </dt>
            <dd class="font-display mt-1 text-3xl font-extrabold text-[var(--mh-text)]">
              {{ openParties.length }} <span class="font-sans text-sm font-medium text-[var(--mh-muted)]">slot terbuka</span>
            </dd>
          </div>
          <div>
            <dt class="text-xs font-semibold uppercase tracking-wide text-[var(--mh-muted)]">
              Agenda Turnamen Kaltim
            </dt>
            <dd class="font-display mt-1 text-3xl font-extrabold text-[var(--mh-gold)]">
              {{ tournaments.length }} <span class="font-sans text-sm font-medium text-[var(--mh-muted)]">jadwal terdata</span>
            </dd>
          </div>
        </dl>
      </div>

      <!-- Right Column: Live Featured LFG Snapshot -->
      <div class="lg:col-span-5">
        <div class="mb-2 flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-[var(--mh-muted)]">
          <span>Party Terbaru di Papan</span>
          <RouterLink to="/lfg" class="text-[var(--mh-accent)] hover:underline">
            Buka semua feed
          </RouterLink>
        </div>

        <PartyCard
          v-if="featuredParty"
          :party="featuredParty"
          @contact-discord="openDiscordModal"
          @toggle-status="togglePartyStatus"
        />

        <EmptyState
          v-else
          icon="fa-solid fa-gamepad"
          title="Belum Ada Party Aktif"
          description="Semua slot party sebelumnya sudah penuh atau berakhir. Buka slot baru agar pemain lain bisa bergabung."
          action-label="Buka Slot Party"
          @action="openCreatePartyModal"
        />
      </div>
    </section>

    <!-- Section 2: Active Party Feed Preview -->
    <section aria-labelledby="home-lfg-heading">
      <div class="mb-5 flex flex-col gap-2 border-b border-[var(--mh-border)] pb-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 id="home-lfg-heading" class="text-3xl font-extrabold uppercase text-[var(--mh-text)]">
            Party yang Sedang Buka Slot
          </h2>
          <p class="mt-1 text-sm text-[var(--mh-muted)]">
            Kotak merah menandakan role yang masih kosong dan bisa langsung kamu isi.
          </p>
        </div>
        <RouterLink
          to="/lfg"
          class="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-[var(--mh-accent)] hover:underline"
        >
          <span>Lihat Semua Party ({{ openParties.length }})</span>
          <i class="fa-solid fa-angle-right" aria-hidden="true"></i>
        </RouterLink>
      </div>

      <div v-if="previewParties.length > 0" class="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        <PartyCard
          v-for="party in previewParties"
          :key="party.id"
          :party="party"
          @contact-discord="openDiscordModal"
          @toggle-status="togglePartyStatus"
        />
      </div>

      <EmptyState
        v-else
        icon="fa-solid fa-users-slash"
        title="Belum Ada Slot Party Terbuka"
        description="Jadilah IGL pertama yang membuka pencarian tim untuk sesi push rank hari ini."
        action-label="Buka Slot Party Baru"
        @action="openCreatePartyModal"
      />
    </section>

    <!-- Section 3: Local Tournaments Editorial Rows (Varied Rhythm vs Party Grid) -->
    <section aria-labelledby="home-tournaments-heading">
      <div class="mb-5 flex flex-col gap-2 border-b border-[var(--mh-border)] pb-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 id="home-tournaments-heading" class="text-3xl font-extrabold uppercase text-[var(--mh-text)]">
            Turnamen Lokal Balikpapan &amp; Kaltim
          </h2>
          <p class="mt-1 text-sm text-[var(--mh-muted)]">
            Agenda turnamen kafe, lomba antar kampus, dan kompetisi komunitas terpusat dalam satu direktori.
          </p>
        </div>
        <RouterLink
          to="/turnamen"
          class="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-[var(--mh-accent)] hover:underline"
        >
          <span>Semua Turnamen ({{ tournaments.length }})</span>
          <i class="fa-solid fa-angle-right" aria-hidden="true"></i>
        </RouterLink>
      </div>

      <div v-if="upcomingTournaments.length > 0" class="space-y-4">
        <article
          v-for="item in upcomingTournaments"
          :key="item.id"
          class="mh-card grid grid-cols-1 overflow-hidden rounded-md md:grid-cols-12"
        >
          <div class="md:col-span-4">
            <TournamentPoster :tournament="item" :compact="true" class="h-full border-b-0 md:border-r" />
          </div>
          <div class="flex flex-col justify-between gap-4 p-5 md:col-span-8">
            <div>
              <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wide">
                <span class="text-[var(--mh-accent)]">{{ item.region }} &middot; {{ item.mode }}</span>
                <span class="text-[var(--mh-muted)]">{{ item.format }}</span>
              </div>
              <h3 class="mt-1.5 text-xl font-bold text-[var(--mh-text)]">
                {{ item.title }}
              </h3>
              <p class="mt-1.5 text-sm leading-relaxed text-[var(--mh-muted)]">
                {{ item.description }}
              </p>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--mh-border)] pt-3.5">
              <div class="flex flex-wrap gap-x-6 gap-y-2 text-xs text-[var(--mh-muted)]">
                <span><i class="fa-regular fa-calendar mr-1.5" aria-hidden="true"></i>{{ item.dateDisplay }}</span>
                <span><i class="fa-solid fa-map-pin mr-1.5" aria-hidden="true"></i>{{ item.location }}</span>
                <span class="font-bold text-[var(--mh-gold)]">
                  <i class="fa-solid fa-trophy mr-1.5" aria-hidden="true"></i>{{ item.prizePool }}
                </span>
              </div>

              <RouterLink
                :to="`/turnamen/${item.id}`"
                class="mh-btn-secondary inline-flex items-center justify-center rounded-md px-4 py-2 text-xs font-bold"
              >
                Lihat Rincian
              </RouterLink>
            </div>
          </div>
        </article>
      </div>

      <EmptyState
        v-else
        icon="fa-solid fa-trophy"
        title="Belum Ada Agenda Turnamen"
        description="Admin belum menambahkan jadwal turnamen lokal. Tambahkan agenda baru melalui Panel Admin."
        action-label="Buka Panel Admin"
        @action="$router.push('/admin')"
      />
    </section>
  </div>
</template>
