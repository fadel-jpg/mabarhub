<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  tournament: {
    type: Object,
    required: true,
  },
  compact: {
    type: Boolean,
    default: false,
  },
})

const imageFailed = ref(false)

watch(
  () => props.tournament?.poster,
  () => {
    imageFailed.value = false
  }
)
</script>

<template>
  <div
    class="relative w-full overflow-hidden border-b border-[var(--mh-border)] bg-[#14171A] text-[#F2F4F7]"
    :class="compact ? 'aspect-[16/9]' : 'aspect-[4/3] rounded-md border'"
  >
    <!-- Real Image when URL / local asset is provided -->
    <img
      v-if="tournament.poster && !imageFailed"
      :src="tournament.poster"
      :alt="`Poster ${tournament.title}`"
      width="800"
      height="450"
      class="h-full w-full object-cover"
      @error="imageFailed = true"
    />

    <!-- Structured Typographic Matchday Poster Placeholder (until user supplies local posters) -->
    <div
      v-else
      class="flex h-full w-full flex-col justify-between p-4 sm:p-5"
      style="background: linear-gradient(155deg, #1B2026 0%, #111417 100%);"
    >
      <div class="flex items-center justify-between gap-2">
        <span class="inline-flex items-center gap-1.5 rounded-sm bg-[var(--mh-accent)] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[var(--mh-accent-fg)]">
          <i class="fa-solid fa-location-dot" aria-hidden="true"></i>
          <span>{{ tournament.region }}</span>
        </span>
        <span class="rounded-sm border border-[#3B4450] bg-[#161B1F] px-2 py-0.5 text-[11px] font-semibold uppercase text-[#D0D6DF]">
          {{ tournament.mode }} &middot; {{ tournament.format }}
        </span>
      </div>

      <div class="my-auto py-3">
        <p class="text-[11px] font-semibold uppercase tracking-wider text-[#A3ACB8]">
          {{ tournament.organizer }}
        </p>
        <p
          class="font-display mt-1 font-extrabold uppercase leading-tight text-white"
          :class="compact ? 'text-2xl' : 'text-3xl sm:text-4xl'"
        >
          {{ tournament.title }}
        </p>
      </div>

      <div class="flex items-end justify-between gap-2 border-t border-[#2C333B] pt-2.5">
        <div>
          <span class="block text-[10px] uppercase tracking-wider text-[#A3ACB8]">Total Prize Pool</span>
          <span class="font-display text-xl font-bold text-[#E5A93B]">{{ tournament.prizePool }}</span>
        </div>
        <span class="text-right text-[11px] text-[#A3ACB8]">
          {{ tournament.dateDisplay }}
        </span>
      </div>
    </div>
  </div>
</template>
