<script setup>
import { ref, provide } from 'vue'
import { useRouter } from 'vue-router'
import AppNavbar from '@/components/AppNavbar.vue'
import AppFooter from '@/components/AppFooter.vue'
import CreatePartyModal from '@/components/CreatePartyModal.vue'
import DiscordContactModal from '@/components/DiscordContactModal.vue'
import { useMabarStore } from '@/composables/useMabarStore'

const router = useRouter()
const { addParty, toastMessage, showToast } = useMabarStore()

const createPartyOpen = ref(false)
const discordModalOpen = ref(false)
const activeDiscordParty = ref(null)

function openCreatePartyModal() {
  createPartyOpen.value = true
}

function openDiscordModal(party) {
  activeDiscordParty.value = party
  discordModalOpen.value = true
}

function handlePartyCreated(payload) {
  addParty(payload)
  showToast(`Party ${payload.ign} berhasil ditayangkan di urutan teratas.`)
}

function handleCloseCreateModal() {
  createPartyOpen.value = false
  if (router.currentRoute.value.path !== '/lfg') {
    router.push('/lfg')
  }
}

provide('openCreatePartyModal', openCreatePartyModal)
provide('openDiscordModal', openDiscordModal)
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <!-- Skip link for keyboard navigation (R-32) -->
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[var(--mh-accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[var(--mh-accent-fg)]"
    >
      Langsung ke konten utama
    </a>

    <AppNavbar @open-create-party="openCreatePartyModal" />

    <main id="main-content" class="mx-auto w-full max-w-6xl flex-1 px-6 py-7 sm:py-10 lg:px-8">
      <RouterView />
    </main>

    <AppFooter />

    <!-- Global Modals -->
    <CreatePartyModal
      :open="createPartyOpen"
      @close="handleCloseCreateModal"
      @created="handlePartyCreated"
    />

    <DiscordContactModal
      :open="discordModalOpen"
      :party="activeDiscordParty"
      @close="discordModalOpen = false"
    />

    <!-- Live Region Toast Notification -->
    <div
      role="status"
      aria-live="polite"
      class="pointer-events-none fixed right-4 bottom-4 z-50 max-w-sm transition-opacity duration-200"
      :class="toastMessage ? 'opacity-100' : 'opacity-0'"
    >
      <div
        v-if="toastMessage"
        class="flex items-center gap-2.5 rounded-md border border-[var(--mh-success)] bg-[var(--mh-surface)] px-4 py-3 text-sm font-semibold text-[var(--mh-text)] shadow-lg"
      >
        <i class="fa-solid fa-circle-check text-[var(--mh-success)]" aria-hidden="true"></i>
        <span>{{ toastMessage }}</span>
      </div>
    </div>
  </div>
</template>
