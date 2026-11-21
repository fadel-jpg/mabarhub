<script setup>
import TournamentPoster from '@/components/TournamentPoster.vue'

defineProps({
  tournament: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <article class="mh-card flex flex-col overflow-hidden rounded-md">
    <TournamentPoster :tournament="tournament" :compact="true" />

    <div class="flex flex-1 flex-col justify-between p-4 sm:p-5">
      <div>
        <h3 class="text-lg font-bold leading-snug text-[var(--mh-text)]">
          {{ tournament.title }}
        </h3>

        <ul class="mt-3 space-y-1.5 text-xs text-[var(--mh-muted)]">
          <li class="flex items-start gap-2">
            <i class="fa-regular fa-calendar mt-0.5 w-4 shrink-0 text-center" aria-hidden="true"></i>
            <span>{{ tournament.dateDisplay }}</span>
          </li>
          <li class="flex items-start gap-2">
            <i class="fa-solid fa-map-pin mt-0.5 w-4 shrink-0 text-center" aria-hidden="true"></i>
            <span>{{ tournament.location }}</span>
          </li>
          <li class="flex items-start gap-2">
            <i class="fa-solid fa-users mt-0.5 w-4 shrink-0 text-center" aria-hidden="true"></i>
            <span>Slot terdaftar: {{ tournament.registeredTeams }}/{{ tournament.maxTeams }} Tim &middot; {{ tournament.entryFee }}</span>
          </li>
        </ul>
      </div>

      <div class="mt-4 flex items-center justify-between gap-3 border-t border-[var(--mh-border)] pt-3.5">
        <div>
          <span class="block text-[11px] text-[var(--mh-muted)]">Prize Pool</span>
          <span class="font-display text-xl font-bold text-[var(--mh-gold)]">
            {{ tournament.prizePool }}
          </span>
        </div>

        <RouterLink
          :to="`/turnamen/${tournament.id}`"
          class="mh-btn-primary inline-flex items-center justify-center rounded-md px-4 py-2 text-xs font-bold"
        >
          Lihat Detail
        </RouterLink>
      </div>
    </div>
  </article>
</template>
