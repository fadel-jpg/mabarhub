<script setup>
import { reactive, ref, watch, computed } from 'vue'
import BaseModal from '@/components/BaseModal.vue'
import { TOURNAMENT_REGIONS, TOURNAMENT_FORMATS } from '@/data/dummyData'

const props = defineProps({
  open: {
    type: Boolean,
    default: false,
  },
  editingTournament: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['close', 'saved'])

const isEditing = computed(() => Boolean(props.editingTournament))

const form = reactive({
  title: '',
  region: 'Balikpapan',
  mode: 'Offline',
  date: '',
  location: '',
  entryFee: '',
  prizePool: '',
  format: 'BO3',
  registeredTeams: 0,
  maxTeams: 16,
  organizer: '',
  registerUrl: '',
  poster: '',
  description: '',
})

const errors = reactive({
  title: '',
  date: '',
  location: '',
  prizePool: '',
  registerUrl: '',
})

const savedSuccess = ref(false)
const savedTitle = ref('')

function populateForm() {
  savedSuccess.value = false
  savedTitle.value = ''
  Object.keys(errors).forEach((k) => {
    errors[k] = ''
  })

  if (props.editingTournament) {
    const t = props.editingTournament
    form.title = t.title || ''
    form.region = t.region || 'Balikpapan'
    form.mode = t.mode || 'Offline'
    form.date = t.date || ''
    form.location = t.location || ''
    form.entryFee = t.entryFee || ''
    form.prizePool = t.prizePool || ''
    form.format = t.format || 'BO3'
    form.registeredTeams = t.registeredTeams ?? 0
    form.maxTeams = t.maxTeams ?? 16
    form.organizer = t.organizer || ''
    form.registerUrl = t.registerUrl || ''
    form.poster = t.poster || ''
    form.description = t.description || ''
  } else {
    form.title = ''
    form.region = 'Balikpapan'
    form.mode = 'Offline'
    form.date = ''
    form.location = ''
    form.entryFee = 'Rp 50.000 / Tim'
    form.prizePool = ''
    form.format = 'BO3'
    form.registeredTeams = 0
    form.maxTeams = 16
    form.organizer = ''
    form.registerUrl = ''
    form.poster = ''
    form.description = ''
  }
}

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) populateForm()
  }
)

function validateAll() {
  errors.title = form.title.trim().length >= 3 ? '' : 'Nama turnamen wajib diisi minimal 3 karakter.'
  errors.date = form.date ? '' : 'Tanggal pelaksanaan wajib dipilih.'
  errors.location = form.location.trim() ? '' : 'Lokasi venue (nama kafe/kampus/online) wajib diisi.'
  errors.prizePool = form.prizePool.trim() ? '' : 'Total prize pool wajib diisi.'
  const url = form.registerUrl.trim()
  if (!url) {
    errors.registerUrl = 'Tautan atau kontak pendaftaran panitia wajib diisi.'
  } else if (!/^https?:\/\/.+/.test(url)) {
    errors.registerUrl = 'Gunakan tautan lengkap diawali https:// (misal link WhatsApp atau Google Form).'
  } else {
    errors.registerUrl = ''
  }

  return !errors.title && !errors.date && !errors.location && !errors.prizePool && !errors.registerUrl
}

function handleSubmit() {
  if (!validateAll()) return
  savedTitle.value = form.title.trim()
  savedSuccess.value = true
  emit('saved', {
    id: props.editingTournament?.id ?? null,
    payload: { ...form },
  })
}
</script>

<template>
  <BaseModal
    :open="open"
    :title="
      savedSuccess
        ? isEditing
          ? 'Turnamen Berhasil Diperbarui'
          : 'Turnamen Berhasil Ditambahkan'
        : isEditing
          ? 'Edit Data Turnamen'
          : 'Tambah Turnamen Baru'
    "
    title-id="tournament-form-modal-title"
    @close="emit('close')"
  >
    <!-- Success Popup State (UC-08 Alur Utama langkah 5) -->
    <div v-if="savedSuccess" class="space-y-4">
      <div class="flex items-start gap-3 rounded-md border border-[var(--mh-success)] bg-[var(--mh-success-soft)] p-4">
        <i class="fa-solid fa-circle-check mt-0.5 text-lg text-[var(--mh-success)]" aria-hidden="true"></i>
        <div>
          <p class="font-bold text-[var(--mh-text)]">
            {{ isEditing ? 'Turnamen Berhasil Diperbarui' : 'Turnamen Berhasil Ditambahkan' }}
          </p>
          <p class="mt-1 text-sm text-[var(--mh-muted)]">
            Data <strong class="text-[var(--mh-text)]">{{ savedTitle }}</strong> sudah otomatis tampil di katalog turnamen publik.
          </p>
        </div>
      </div>

      <div class="flex justify-end">
        <button
          type="button"
          class="mh-btn-primary rounded-md px-5 py-2 text-sm font-bold"
          @click="emit('close')"
        >
          Selesai
        </button>
      </div>
    </div>

    <!-- Form (UC-08) -->
    <form v-else novalidate class="space-y-4" @submit.prevent="handleSubmit">
      <div>
        <label for="tour-title" class="mb-1 block text-sm font-semibold text-[var(--mh-text)]">
          Nama Turnamen <span class="text-[var(--mh-danger)]" aria-hidden="true">*</span>
        </label>
        <input
          id="tour-title"
          v-model="form.title"
          type="text"
          required
          autofocus
          class="mh-input text-sm"
          placeholder="Contoh: Balikpapan Coffee Cup S2"
          :aria-invalid="errors.title ? 'true' : 'false'"
        />
        <p v-if="errors.title" class="mt-1 flex items-center gap-1.5 text-xs font-semibold text-[var(--mh-danger)]">
          <i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i>
          <span>{{ errors.title }}</span>
        </p>
      </div>

      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label for="tour-region" class="mb-1 block text-sm font-semibold text-[var(--mh-text)]">Wilayah</label>
          <select id="tour-region" v-model="form.region" class="mh-input text-sm">
            <option v-for="reg in TOURNAMENT_REGIONS" :key="reg" :value="reg">{{ reg }}</option>
          </select>
        </div>
        <div>
          <label for="tour-mode" class="mb-1 block text-sm font-semibold text-[var(--mh-text)]">Mode Pelaksanaan</label>
          <select id="tour-mode" v-model="form.mode" class="mh-input text-sm">
            <option value="Offline">Offline (Venue)</option>
            <option value="Online">Online</option>
          </select>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label for="tour-date" class="mb-1 block text-sm font-semibold text-[var(--mh-text)]">
            Tanggal Pelaksanaan <span class="text-[var(--mh-danger)]" aria-hidden="true">*</span>
          </label>
          <input
            id="tour-date"
            v-model="form.date"
            type="date"
            required
            class="mh-input text-sm"
            :aria-invalid="errors.date ? 'true' : 'false'"
          />
          <p v-if="errors.date" class="mt-1 flex items-center gap-1.5 text-xs font-semibold text-[var(--mh-danger)]">
            <i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i>
            <span>{{ errors.date }}</span>
          </p>
        </div>

        <div>
          <label for="tour-format" class="mb-1 block text-sm font-semibold text-[var(--mh-text)]">Format Tanding</label>
          <select id="tour-format" v-model="form.format" class="mh-input text-sm">
            <option v-for="fmt in TOURNAMENT_FORMATS" :key="fmt" :value="fmt">{{ fmt }}</option>
          </select>
        </div>
      </div>

      <div>
        <label for="tour-location" class="mb-1 block text-sm font-semibold text-[var(--mh-text)]">
          Lokasi Venue (Kafe / Kampus / Online) <span class="text-[var(--mh-danger)]" aria-hidden="true">*</span>
        </label>
        <input
          id="tour-location"
          v-model="form.location"
          type="text"
          required
          class="mh-input text-sm"
          placeholder="Contoh: Food Court Grand City, Balikpapan"
          :aria-invalid="errors.location ? 'true' : 'false'"
        />
        <p v-if="errors.location" class="mt-1 flex items-center gap-1.5 text-xs font-semibold text-[var(--mh-danger)]">
          <i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i>
          <span>{{ errors.location }}</span>
        </p>
      </div>

      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label for="tour-prize" class="mb-1 block text-sm font-semibold text-[var(--mh-text)]">
            Total Prize Pool <span class="text-[var(--mh-danger)]" aria-hidden="true">*</span>
          </label>
          <input
            id="tour-prize"
            v-model="form.prizePool"
            type="text"
            required
            class="mh-input text-sm"
            placeholder="Contoh: Rp 5.000.000"
            :aria-invalid="errors.prizePool ? 'true' : 'false'"
          />
          <p v-if="errors.prizePool" class="mt-1 flex items-center gap-1.5 text-xs font-semibold text-[var(--mh-danger)]">
            <i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i>
            <span>{{ errors.prizePool }}</span>
          </p>
        </div>

        <div>
          <label for="tour-fee" class="mb-1 block text-sm font-semibold text-[var(--mh-text)]">Biaya Pendaftaran</label>
          <input
            id="tour-fee"
            v-model="form.entryFee"
            type="text"
            class="mh-input text-sm"
            placeholder="Contoh: Rp 50.000 / Tim"
          />
        </div>
      </div>

      <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div>
          <label for="tour-org" class="mb-1 block text-sm font-semibold text-[var(--mh-text)]">Penyelenggara</label>
          <input
            id="tour-org"
            v-model="form.organizer"
            type="text"
            class="mh-input text-sm"
            placeholder="Nama komunitas / kafe"
          />
        </div>
        <div>
          <label for="tour-reg-teams" class="mb-1 block text-sm font-semibold text-[var(--mh-text)]">Tim Terdaftar</label>
          <input
            id="tour-reg-teams"
            v-model.number="form.registeredTeams"
            type="number"
            min="0"
            max="128"
            class="mh-input text-sm"
          />
        </div>
        <div>
          <label for="tour-max-teams" class="mb-1 block text-sm font-semibold text-[var(--mh-text)]">Kuota Maksimal</label>
          <input
            id="tour-max-teams"
            v-model.number="form.maxTeams"
            type="number"
            min="4"
            max="128"
            class="mh-input text-sm"
          />
        </div>
      </div>

      <div>
        <label for="tour-url" class="mb-1 block text-sm font-semibold text-[var(--mh-text)]">
          Tautan Pendaftaran Panitia <span class="text-[var(--mh-danger)]" aria-hidden="true">*</span>
        </label>
        <p class="mb-1 text-xs text-[var(--mh-muted)]">Masukkan link WhatsApp panitia atau Google Form pendaftaran.</p>
        <input
          id="tour-url"
          v-model="form.registerUrl"
          type="url"
          required
          class="mh-input text-sm"
          placeholder="https://wa.me/62812..."
          :aria-invalid="errors.registerUrl ? 'true' : 'false'"
        />
        <p v-if="errors.registerUrl" class="mt-1 flex items-center gap-1.5 text-xs font-semibold text-[var(--mh-danger)]">
          <i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i>
          <span>{{ errors.registerUrl }}</span>
        </p>
      </div>

      <div>
        <label for="tour-poster" class="mb-1 block text-sm font-semibold text-[var(--mh-text)]">
          URL Poster Acara (Opsional)
        </label>
        <input
          id="tour-poster"
          v-model="form.poster"
          type="url"
          class="mh-input text-sm"
          placeholder="Kosongkan untuk memakai poster tipografi otomatis"
        />
      </div>

      <div>
        <label for="tour-desc" class="mb-1 block text-sm font-semibold text-[var(--mh-text)]">
          Deskripsi &amp; Aturan Singkat
        </label>
        <textarea
          id="tour-desc"
          v-model="form.description"
          rows="3"
          class="mh-input text-sm"
          placeholder="Jelaskan alur technical meeting, syarat peserta, atau detail babak gugur."
        ></textarea>
      </div>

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
          Simpan Data
        </button>
      </div>
    </form>
  </BaseModal>
</template>
