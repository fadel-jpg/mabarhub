<script setup>
import { reactive, ref, watch } from 'vue'
import BaseModal from '@/components/BaseModal.vue'
import { MLBB_ROLES, RANK_TIERS, DURATION_OPTIONS } from '@/data/dummyData'

const props = defineProps({
  open: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['close', 'created'])

const form = reactive({
  ign: '',
  rolesNeeded: ['Roamer'],
  rank: 'Immortal 100-199',
  durationHours: 3,
  discord: '',
  notes: '',
})

const errors = reactive({
  ign: '',
  rolesNeeded: '',
  rank: '',
  discord: '',
})

const submittedSuccess = ref(false)
const createdSummary = ref(null)

function resetForm() {
  form.ign = ''
  form.rolesNeeded = ['Roamer']
  form.rank = 'Immortal 100-199'
  form.durationHours = 3
  form.discord = ''
  form.notes = ''
  errors.ign = ''
  errors.rolesNeeded = ''
  errors.rank = ''
  errors.discord = ''
  submittedSuccess.value = false
  createdSummary.value = null
}

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      resetForm()
    }
  }
)

function toggleRole(roleId) {
  const index = form.rolesNeeded.indexOf(roleId)
  if (index >= 0) {
    form.rolesNeeded.splice(index, 1)
  } else if (form.rolesNeeded.length < 4) {
    form.rolesNeeded.push(roleId)
  }
  validateField('rolesNeeded')
}

function validateField(field) {
  if (field === 'ign') {
    const val = form.ign.trim()
    if (!val) {
      errors.ign = 'In-Game Name (IGN) wajib diisi.'
    } else if (val.length < 2) {
      errors.ign = 'IGN minimal 2 karakter.'
    } else {
      errors.ign = ''
    }
  }

  if (field === 'rolesNeeded') {
    if (form.rolesNeeded.length === 0) {
      errors.rolesNeeded = 'Pilih minimal 1 role yang dicari (maksimal 4 role).'
    } else {
      errors.rolesNeeded = ''
    }
  }

  if (field === 'rank') {
    errors.rank = form.rank ? '' : 'Pilih target tier rank terlebih dahulu.'
  }

  if (field === 'discord') {
    const val = form.discord.trim()
    // Format username Discord modern (huruf, angka, titik, underscore) atau tag lama nama#1234
    const discordPattern = /^[a-zA-Z0-9._-]{2,32}(#\d{4})?$/
    if (!val) {
      errors.discord = 'Username atau tag Discord IGL wajib diisi.'
    } else if (!discordPattern.test(val)) {
      errors.discord = 'Format Discord tidak valid. Gunakan huruf, angka, titik, underscore, atau format nama#1234 tanpa spasi.'
    } else {
      errors.discord = ''
    }
  }
}

function handleSubmit() {
  validateField('ign')
  validateField('rolesNeeded')
  validateField('rank')
  validateField('discord')

  if (errors.ign || errors.rolesNeeded || errors.rank || errors.discord) {
    return
  }

  const payload = {
    ign: form.ign.trim(),
    rolesNeeded: [...form.rolesNeeded],
    rank: form.rank,
    durationHours: form.durationHours,
    discord: form.discord.trim(),
    notes: form.notes.trim(),
  }

  createdSummary.value = payload
  submittedSuccess.value = true
  emit('created', payload)
}
</script>

<template>
  <BaseModal
    :open="open"
    :title="submittedSuccess ? 'Party Berhasil Ditayangkan!' : 'Buka Slot Party Baru'"
    title-id="create-party-modal-title"
    @close="emit('close')"
  >
    <!-- Success Confirmation State (UC-03 Alur Utama langkah 6) -->
    <div v-if="submittedSuccess && createdSummary" class="space-y-4">
      <div class="flex items-start gap-3 rounded-md border border-[var(--mh-success)] bg-[var(--mh-success-soft)] p-4">
        <i class="fa-solid fa-circle-check mt-0.5 text-lg text-[var(--mh-success)]" aria-hidden="true"></i>
        <div>
          <p class="font-bold text-[var(--mh-text)]">Party Berhasil Ditayangkan!</p>
          <p class="mt-1 text-sm text-[var(--mh-muted)]">
            Kartu party milik <strong class="text-[var(--mh-text)]">{{ createdSummary.ign }}</strong> sudah tampil di urutan paling atas pada papan Cari Party (LFG).
          </p>
        </div>
      </div>

      <dl class="grid grid-cols-1 gap-2 rounded-md border border-[var(--mh-border)] bg-[var(--mh-surface-alt)] p-4 text-sm sm:grid-cols-2">
        <div>
          <dt class="text-xs text-[var(--mh-muted)]">Role Dicari</dt>
          <dd class="font-semibold text-[var(--mh-text)]">{{ createdSummary.rolesNeeded.join(', ') }}</dd>
        </div>
        <div>
          <dt class="text-xs text-[var(--mh-muted)]">Target Rank</dt>
          <dd class="font-semibold text-[var(--mh-gold)]">{{ createdSummary.rank }}</dd>
        </div>
        <div>
          <dt class="text-xs text-[var(--mh-muted)]">Durasi Aktif</dt>
          <dd class="font-semibold text-[var(--mh-text)]">{{ createdSummary.durationHours }} Jam</dd>
        </div>
        <div>
          <dt class="text-xs text-[var(--mh-muted)]">Discord IGL</dt>
          <dd class="font-mono font-semibold text-[var(--mh-text)]">{{ createdSummary.discord }}</dd>
        </div>
      </dl>

      <div class="flex flex-wrap justify-end gap-2 pt-2">
        <button
          type="button"
          class="mh-btn-secondary rounded-md px-4 py-2 text-sm font-semibold"
          @click="resetForm"
        >
          Buat Slot Lain
        </button>
        <button
          type="button"
          class="mh-btn-primary rounded-md px-5 py-2 text-sm font-bold"
          @click="emit('close')"
        >
          Lihat di Feed Party
        </button>
      </div>
    </div>

    <!-- Party Input Form (UC-03) -->
    <form v-else novalidate class="space-y-4" @submit.prevent="handleSubmit">
      <!-- IGN -->
      <div>
        <label for="party-ign" class="mb-1 block text-sm font-semibold text-[var(--mh-text)]">
          In-Game Name (IGN) <span class="text-[var(--mh-danger)]" aria-hidden="true">*</span>
        </label>
        <p id="party-ign-hint" class="mb-1.5 text-xs text-[var(--mh-muted)]">
          Nama akun Mobile Legends kamu sebagai IGL.
        </p>
        <input
          id="party-ign"
          v-model="form.ign"
          type="text"
          required
          autofocus
          class="mh-input text-sm"
          placeholder="Contoh: FadelWave"
          :aria-invalid="errors.ign ? 'true' : 'false'"
          :aria-describedby="errors.ign ? 'party-ign-hint party-ign-error' : 'party-ign-hint'"
          @blur="validateField('ign')"
          @input="errors.ign && validateField('ign')"
        />
        <p
          v-if="errors.ign"
          id="party-ign-error"
          class="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-[var(--mh-danger)]"
        >
          <i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i>
          <span>{{ errors.ign }}</span>
        </p>
      </div>

      <!-- Role Needed (Multi-select max 4) -->
      <div>
        <span class="mb-1 block text-sm font-semibold text-[var(--mh-text)]">
          Role / Lane yang Dicari <span class="text-[var(--mh-danger)]" aria-hidden="true">*</span>
        </span>
        <p class="mb-2 text-xs text-[var(--mh-muted)]">
          Pilih 1 sampai 4 role kosong. Jumlah slot terisi otomatis menyesuaikan ({{ 5 - form.rolesNeeded.length }}/5 terisi).
        </p>
        <div class="flex flex-wrap gap-2" role="group" aria-label="Pilihan role yang dicari">
          <button
            v-for="role in MLBB_ROLES"
            :key="role.id"
            type="button"
            class="min-h-[44px] rounded-md border px-3.5 text-xs font-bold transition-colors"
            :class="
              form.rolesNeeded.includes(role.id)
                ? 'border-[var(--mh-accent)] bg-[var(--mh-accent)] text-[var(--mh-accent-fg)]'
                : 'border-[var(--mh-control-border)] bg-[var(--mh-surface-alt)] text-[var(--mh-text)] hover:border-[var(--mh-accent)]'
            "
            :aria-pressed="form.rolesNeeded.includes(role.id)"
            @click="toggleRole(role.id)"
          >
            {{ role.label }}
          </button>
        </div>
        <p
          v-if="errors.rolesNeeded"
          class="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-[var(--mh-danger)]"
        >
          <i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i>
          <span>{{ errors.rolesNeeded }}</span>
        </p>
      </div>

      <!-- Target Rank -->
      <div>
        <label for="party-rank" class="mb-1 block text-sm font-semibold text-[var(--mh-text)]">
          Pilihan Rentang Rank / Bintang <span class="text-[var(--mh-danger)]" aria-hidden="true">*</span>
        </label>
        <select
          id="party-rank"
          v-model="form.rank"
          required
          class="mh-input text-sm"
          :aria-invalid="errors.rank ? 'true' : 'false'"
          @change="validateField('rank')"
        >
          <option v-for="tier in RANK_TIERS" :key="tier" :value="tier">
            {{ tier }}
          </option>
        </select>
        <p
          v-if="errors.rank"
          class="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-[var(--mh-danger)]"
        >
          <i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i>
          <span>{{ errors.rank }}</span>
        </p>
      </div>

      <!-- Active Duration -->
      <div>
        <span class="mb-1.5 block text-sm font-semibold text-[var(--mh-text)]">
          Durasi Aktif Kartu
        </span>
        <div class="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <button
            v-for="opt in DURATION_OPTIONS"
            :key="opt.value"
            type="button"
            class="min-h-[44px] rounded-md border px-3 text-xs font-bold transition-colors"
            :class="
              form.durationHours === opt.value
                ? 'border-[var(--mh-accent)] bg-[var(--mh-accent-soft)] text-[var(--mh-accent)]'
                : 'border-[var(--mh-control-border)] bg-[var(--mh-surface-alt)] text-[var(--mh-text)] hover:border-[var(--mh-accent)]'
            "
            :aria-pressed="form.durationHours === opt.value"
            @click="form.durationHours = opt.value"
          >
            {{ opt.label }}
          </button>
        </div>
      </div>

      <!-- Discord Username -->
      <div>
        <label for="party-discord" class="mb-1 block text-sm font-semibold text-[var(--mh-text)]">
          Username / Tag Discord IGL <span class="text-[var(--mh-danger)]" aria-hidden="true">*</span>
        </label>
        <p id="party-discord-hint" class="mb-1.5 text-xs text-[var(--mh-muted)]">
          Format tanpa spasi, contoh: fadelwave atau fadel#1044. Dipakai calon rekan untuk kirim SS profil rank.
        </p>
        <input
          id="party-discord"
          v-model="form.discord"
          type="text"
          required
          class="mh-input font-mono text-sm"
          placeholder="Contoh: fadel.bpn atau fadel#1044"
          :aria-invalid="errors.discord ? 'true' : 'false'"
          :aria-describedby="errors.discord ? 'party-discord-hint party-discord-error' : 'party-discord-hint'"
          @blur="validateField('discord')"
          @input="errors.discord && validateField('discord')"
        />
        <p
          v-if="errors.discord"
          id="party-discord-error"
          class="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-[var(--mh-danger)]"
        >
          <i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i>
          <span>{{ errors.discord }}</span>
        </p>
      </div>

      <!-- Optional Notes -->
      <div>
        <label for="party-notes" class="mb-1 block text-sm font-semibold text-[var(--mh-text)]">
          Catatan Tambahan (Opsional)
        </label>
        <textarea
          id="party-notes"
          v-model="form.notes"
          rows="3"
          maxlength="220"
          class="mh-input text-sm"
          placeholder="Misal: wajib on mic, fokus objektif turtle, cari partner push jam 20.00 WITA."
        ></textarea>
      </div>

      <!-- Submit Bar -->
      <div class="flex flex-wrap justify-end gap-2 border-t border-[var(--mh-border)] pt-4">
        <button
          type="button"
          class="mh-btn-secondary rounded-md px-4 py-2 text-sm font-semibold"
          @click="emit('close')"
        >
          Batal
        </button>
        <button
          type="submit"
          class="mh-btn-primary rounded-md px-5 py-2 text-sm font-bold"
        >
          Publikasikan Party
        </button>
      </div>
    </form>
  </BaseModal>
</template>
