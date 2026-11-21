<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useTheme } from '@/composables/useTheme'

const emit = defineEmits(['open-create-party'])

const { theme, toggleTheme } = useTheme()
const menuOpen = ref(false)

const navLinks = [
  { label: 'Beranda', to: '/' },
  { label: 'Cari Party', to: '/lfg' },
  { label: 'Turnamen', to: '/turnamen' },
  { label: 'Admin', to: '/admin' },
  { label: 'Tentang', to: '/about' },
]

function handleKeydown(event) {
  if (event.key === 'Escape' && menuOpen.value) {
    menuOpen.value = false
  }
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-[#2C333B] bg-[#14171A] text-[#F2F4F7]">
    <nav
      aria-label="Navigasi utama"
      class="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3"
    >
      <!-- Brand Wordmark -->
      <RouterLink
        to="/"
        class="inline-flex min-h-[44px] items-center gap-2 text-[#F2F4F7] hover:opacity-90"
        @click="menuOpen = false"
      >
        <span class="inline-block h-6 w-1.5 bg-[#EE5B40]" aria-hidden="true"></span>
        <span class="font-display text-2xl font-extrabold tracking-wide uppercase">
          Mabar<span class="text-[#EE5B40]">Hub</span>
        </span>
      </RouterLink>

      <!-- Desktop Navigation Links -->
      <ul class="hidden items-center gap-1 lg:flex">
        <li v-for="link in navLinks" :key="link.to">
          <RouterLink
            :to="link.to"
            class="inline-flex min-h-[44px] items-center rounded px-3 py-2 text-sm font-medium text-[#C5CCD6] transition hover:bg-[#1E242B] hover:text-white"
            active-class="bg-[#1E242B] !text-white font-semibold border-b-2 border-[#EE5B40] rounded-b-none"
          >
            {{ link.label }}
          </RouterLink>
        </li>
      </ul>

      <!-- Desktop Actions -->
      <div class="hidden items-center gap-2 lg:flex">
        <button
          type="button"
          class="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#4B5563] bg-[#1B2026] px-3 py-2 text-xs font-semibold text-[#F2F4F7] transition hover:bg-[#262D35]"
          :aria-pressed="theme === 'light'"
          @click="toggleTheme"
        >
          <i
            :class="theme === 'dark' ? 'fa-solid fa-sun text-[#E5A93B]' : 'fa-solid fa-moon text-[#F2F4F7]'"
            aria-hidden="true"
          ></i>
          <span>{{ theme === 'dark' ? 'Mode Terang' : 'Mode Gelap' }}</span>
        </button>

        <button
          type="button"
          class="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#EE5B40] px-4 py-2 text-sm font-bold text-[#0E1113] transition hover:bg-[#F2725B]"
          @click="emit('open-create-party')"
        >
          <i class="fa-solid fa-plus" aria-hidden="true"></i>
          <span>Buka Slot</span>
        </button>
      </div>

      <!-- Mobile & Tablet Controls -->
      <div class="flex items-center gap-2 lg:hidden">
        <button
          type="button"
          class="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[#4B5563] bg-[#1B2026] px-2.5 text-sm text-[#F2F4F7] hover:bg-[#262D35]"
          :aria-label="theme === 'dark' ? 'Ubah ke mode terang' : 'Ubah ke mode gelap'"
          :aria-pressed="theme === 'light'"
          @click="toggleTheme"
        >
          <i
            :class="theme === 'dark' ? 'fa-solid fa-sun text-[#E5A93B]' : 'fa-solid fa-moon text-[#F2F4F7]'"
            aria-hidden="true"
          ></i>
        </button>

        <button
          type="button"
          class="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#4B5563] bg-[#1B2026] px-3 py-2 text-sm font-semibold text-[#F2F4F7] hover:bg-[#262D35]"
          :aria-expanded="menuOpen"
          aria-controls="mobile-nav-panel"
          @click="menuOpen = !menuOpen"
        >
          <i :class="menuOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'" aria-hidden="true"></i>
          <span>{{ menuOpen ? 'Tutup' : 'Menu' }}</span>
        </button>
      </div>
    </nav>

    <!-- Mobile & Tablet Navigation Panel -->
    <div
      v-if="menuOpen"
      id="mobile-nav-panel"
      class="border-t border-[#2C333B] bg-[#14171A] px-4 py-4 lg:hidden"
    >
      <ul class="flex flex-col gap-1.5">
        <li v-for="link in navLinks" :key="link.to">
          <RouterLink
            :to="link.to"
            class="flex min-h-[44px] items-center rounded-md px-3 py-2 text-sm font-medium text-[#C5CCD6] hover:bg-[#1E242B] hover:text-white"
            active-class="bg-[#1E242B] !text-white font-semibold border-l-2 border-[#EE5B40]"
            @click="menuOpen = false"
          >
            {{ link.label }}
          </RouterLink>
        </li>
      </ul>

      <div class="mt-4 border-t border-[#2C333B] pt-4">
        <button
          type="button"
          class="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#EE5B40] px-4 py-2.5 text-sm font-bold text-[#0E1113] hover:bg-[#F2725B]"
          @click="
            menuOpen = false;
            emit('open-create-party')
          "
        >
          <i class="fa-solid fa-plus" aria-hidden="true"></i>
          <span>Buka Slot Party Baru</span>
        </button>
      </div>
    </div>
  </header>
</template>
