<script setup>
import { ref, watch } from 'vue'
import BaseModal from '@/components/BaseModal.vue'

const props = defineProps({
  open: {
    type: Boolean,
    default: false,
  },
  party: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['close'])

const copyState = ref('idle') // 'idle' | 'copied' | 'failed'
const statusMessage = ref('')
let resetTimer = null
let lastAnnouncement = ''

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      copyState.value = 'idle'
      statusMessage.value = ''
      window.clearTimeout(resetTimer)
    }
  }
)

function legacyCopy(text) {
  const field = Object.assign(document.createElement('textarea'), { value: text })
  field.setAttribute('readonly', '')
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0'
  document.body.append(field)
  field.select()
  try {
    return document.execCommand('copy')
  } finally {
    field.remove()
  }
}

function announceCopyResult(ok) {
  window.clearTimeout(resetTimer)
  copyState.value = ok ? 'copied' : 'failed'
  let message = ok ? 'Username Discord disalin' : 'Gagal menyalin otomatis, salin manual di kolom bawah'
  if (message === lastAnnouncement) {
    message += '\u00A0'
  }
  lastAnnouncement = message
  statusMessage.value = ''
  requestAnimationFrame(() => {
    statusMessage.value = message
  })
  resetTimer = window.setTimeout(() => {
    copyState.value = 'idle'
    statusMessage.value = ''
  }, 2600)
}

async function copyDiscordUsername() {
  const text = props.party?.discord?.trim()
  if (!text) return
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text)
    } else if (!legacyCopy(text)) {
      throw new Error('Clipboard unavailable')
    }
    announceCopyResult(true)
  } catch {
    if (legacyCopy(text)) {
      announceCopyResult(true)
    } else {
      announceCopyResult(false)
    }
  }
}
</script>

<template>
  <BaseModal
    :open="open"
    title="Koordinasi via Discord"
    title-id="discord-contact-modal-title"
    @close="emit('close')"
  >
    <div v-if="party" class="space-y-4">
      <div class="rounded-md border border-[var(--mh-border)] bg-[var(--mh-surface-alt)] p-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p class="text-xs text-[var(--mh-muted)]">In-Game Leader (IGL)</p>
            <p class="text-base font-bold text-[var(--mh-text)]">{{ party.ign }}</p>
          </div>
          <span class="rounded-sm border border-[var(--mh-gold)] bg-[var(--mh-gold-soft)] px-2 py-0.5 text-xs font-bold text-[var(--mh-gold)]">
            {{ party.rank }}
          </span>
        </div>
        <p class="mt-2 text-xs text-[var(--mh-muted)]">
          Role yang dicari: <strong class="text-[var(--mh-text)]">{{ party.rolesNeeded.join(', ') }}</strong>
        </p>
      </div>

      <!-- Manual Copy Field (UC-04 Alur Alternatif fallback) -->
      <div>
        <label for="discord-manual-copy" class="mb-1.5 block text-sm font-semibold text-[var(--mh-text)]">
          Username / Tag Discord IGL
        </label>
        <div class="flex flex-col gap-2 sm:flex-row">
          <input
            id="discord-manual-copy"
            type="text"
            readonly
            :value="party.discord"
            class="mh-input flex-1 font-mono text-sm font-semibold"
            @focus="$event.target.select()"
          />
          <button
            type="button"
            class="mh-btn-primary inline-flex shrink-0 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-bold"
            @click="copyDiscordUsername"
          >
            <i
              :class="copyState === 'copied' ? 'fa-solid fa-check' : 'fa-regular fa-copy'"
              aria-hidden="true"
            ></i>
            <span>{{ copyState === 'copied' ? 'Tersalin' : 'Salin Username' }}</span>
          </button>
        </div>

        <!-- Live Region outside button, shown via opacity per copy-button guidance -->
        <p
          role="status"
          aria-live="polite"
          class="mt-1.5 min-h-[1.25rem] text-xs font-semibold transition-opacity duration-150"
          :class="[
            statusMessage ? 'opacity-100' : 'opacity-0',
            copyState === 'failed' ? 'text-[var(--mh-danger)]' : 'text-[var(--mh-success)]',
          ]"
        >
          {{ statusMessage }}
        </p>
      </div>

      <ol class="space-y-2 rounded-md border border-[var(--mh-border)] p-4 text-xs leading-relaxed text-[var(--mh-muted)]">
        <li><strong class="text-[var(--mh-text)]">1.</strong> Salin username Discord IGL di atas (atau blok teks di kotak untuk salin manual).</li>
        <li><strong class="text-[var(--mh-text)]">2.</strong> Kirim pesan pribadi di Discord beserta screenshot profil rank akun MLBB kamu.</li>
        <li><strong class="text-[var(--mh-text)]">3.</strong> Setelah diverifikasi IGL, langsung masuk voice chat dan lobby pertandingan.</li>
      </ol>

      <div class="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--mh-border)] pt-4">
        <a
          href="https://discord.com/channels/@me"
          target="_blank"
          rel="noopener noreferrer"
          class="mh-btn-secondary inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold"
        >
          <i class="fa-brands fa-discord" aria-hidden="true"></i>
          <span>Buka Discord Web</span>
        </a>
        <button
          type="button"
          class="mh-btn-secondary rounded-md px-4 py-2 text-sm font-semibold"
          @click="emit('close')"
        >
          Tutup
        </button>
      </div>
    </div>
  </BaseModal>
</template>
