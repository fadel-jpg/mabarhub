<script setup>
import { reactive, ref } from 'vue'
import { useMabarStore } from '@/composables/useMabarStore'

const { showToast } = useMabarStore()

const contactForm = reactive({
  name: '',
  email: '',
  message: '',
})

const contactErrors = reactive({
  name: '',
  email: '',
  message: '',
})

const sentSuccess = ref(false)

function validateContact() {
  contactErrors.name = contactForm.name.trim().length >= 2 ? '' : 'Nama pengirim wajib diisi.'
  const emailVal = contactForm.email.trim()
  contactErrors.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)
    ? ''
    : 'Masukkan alamat email yang valid (contoh: nama@email.com).'
  contactErrors.message =
    contactForm.message.trim().length >= 10
      ? ''
      : 'Tulis detail pesan atau info turnamen minimal 10 karakter.'
  return !contactErrors.name && !contactErrors.email && !contactErrors.message
}

function handleContactSubmit() {
  if (!validateContact()) return
  sentSuccess.value = true
  showToast('Pesan kamu berhasil tercatat. Terima kasih!')
  contactForm.name = ''
  contactForm.email = ''
  contactForm.message = ''
}
</script>

<template>
  <div class="space-y-12">
    <!-- Top Editorial Intro (UC-10) -->
    <section class="max-w-3xl border-b border-[var(--mh-border)] pb-8">
      <p class="text-xs font-bold uppercase tracking-wider text-[var(--mh-accent)]">
        Tentang Platform &amp; Panduan Komunitas
      </p>
      <h1 class="mt-2 text-4xl font-extrabold uppercase leading-tight text-[var(--mh-text)] sm:text-5xl">
        Kenapa MabarHub Dibangun untuk Pemain MLBB Balikpapan &amp; Kaltim
      </h1>
      <p class="mt-4 text-base leading-relaxed text-[var(--mh-muted)]">
        MabarHub hadir sebagai papan informasi publik berbasis Single-Page Application (SPA) yang bisa dibuka cepat dari browser tanpa login rumit. Fokusnya menyelesaikan tiga masalah harian pemain kompetitif di Kalimantan Timur: tabrakan role saat solo rank, ketimpangan jam terbang di bracket Mythical Immortal, dan jadwal turnamen kafe atau kampus yang tercecer di status media sosial.
      </p>
    </section>

    <!-- Editorial Two-Column Section: Workflow & Community Rules (NOT generic 3-round-icon cards!) -->
    <section class="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div class="space-y-5 lg:col-span-7">
        <h2 class="text-3xl font-extrabold uppercase text-[var(--mh-text)]">
          Alur Kerja Pencocokan Party &amp; Verifikasi
        </h2>

        <ol class="divide-y divide-[var(--mh-border)] border-y border-[var(--mh-border)]">
          <li class="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12">
            <span class="font-display text-2xl font-extrabold text-[var(--mh-accent)] sm:col-span-2">01</span>
            <div class="sm:col-span-10">
              <h3 class="text-base font-bold text-[var(--mh-text)]">Saring berdasarkan role kosong &amp; bracket bintang</h3>
              <p class="mt-1 text-sm leading-relaxed text-[var(--mh-muted)]">
                Di halaman Cari Party, setiap kartu memperlihatkan 5 slot lane MLBB (EXP, JGL, MID, GLD, ROAM) beserta pembagian bracket Immortal (100-199, 200-299, 300-500, hingga 500++) supaya tim yang terbentuk seimbang.
              </p>
            </div>
          </li>

          <li class="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12">
            <span class="font-display text-2xl font-extrabold text-[var(--mh-accent)] sm:col-span-2">02</span>
            <div class="sm:col-span-10">
              <h3 class="text-base font-bold text-[var(--mh-text)]">Verifikasi bukti profil &amp; voice chat lewat Discord</h3>
              <p class="mt-1 text-sm leading-relaxed text-[var(--mh-muted)]">
                Website berperan sebagai etalase pencocokan data. Setelah menemukan party yang cocok, salin username Discord IGL untuk mengirim tangkapan layar (screenshot) profil rank asli dan langsung masuk voice chat.
              </p>
            </div>
          </li>

          <li class="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12">
            <span class="font-display text-2xl font-extrabold text-[var(--mh-accent)] sm:col-span-2">03</span>
            <div class="sm:col-span-10">
              <h3 class="text-base font-bold text-[var(--mh-text)]">Durasi otomatis &amp; penutupan slot manual</h3>
              <p class="mt-1 text-sm leading-relaxed text-[var(--mh-muted)]">
                Setiap kartu mabar memakai batas waktu aktif (3, 6, 12, atau 24 jam). IGL juga bisa langsung menekan tombol Tutup Slot jika 5 pemain sudah terkumpul agar feed selalu segar dan tidak dipenuhi postingan lama.
              </p>
            </div>
          </li>

          <li class="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12">
            <span class="font-display text-2xl font-extrabold text-[var(--mh-accent)] sm:col-span-2">04</span>
            <div class="sm:col-span-10">
              <h3 class="text-base font-bold text-[var(--mh-text)]">Pantau &amp; daftar turnamen komunitas lokal</h3>
              <p class="mt-1 text-sm leading-relaxed text-[var(--mh-muted)]">
                Katalog Turnamen menghimpun jadwal resmi di Balikpapan, Samarinda, hingga online regional lengkap dengan format BO1/BO3, biaya pendaftaran, lokasi venue, prize pool, dan tautan kontak panitia.
              </p>
            </div>
          </li>
        </ol>
      </div>

      <!-- Right Column: Community Guidelines & Scope -->
      <aside class="space-y-5 lg:col-span-5">
        <div class="mh-card rounded-md p-5">
          <h2 class="text-2xl font-extrabold uppercase text-[var(--mh-text)]">
            Pedoman Komunitas
          </h2>
          <ul class="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--mh-muted)]">
            <li class="flex items-start gap-2.5">
              <i class="fa-solid fa-check mt-1 text-xs text-[var(--mh-accent)]" aria-hidden="true"></i>
              <span>Cantumkan tier rank dan jumlah bintang yang jujur saat membuka slot party.</span>
            </li>
            <li class="flex items-start gap-2.5">
              <i class="fa-solid fa-check mt-1 text-xs text-[var(--mh-accent)]" aria-hidden="true"></i>
              <span>Dilarang mengirim spam promosi joki, konten toxic, atau kontak palsu; Admin berhak menghapus postingan terkait.</span>
            </li>
            <li class="flex items-start gap-2.5">
              <i class="fa-solid fa-check mt-1 text-xs text-[var(--mh-accent)]" aria-hidden="true"></i>
              <span>Tutup slot party begitu tim sudah penuh agar pemain lain tidak menunggu balasan Discord.</span>
            </li>
          </ul>
        </div>

        <div class="mh-card rounded-md p-5">
          <h2 class="text-2xl font-extrabold uppercase text-[var(--mh-text)]">
            Informasi Proyek
          </h2>
          <dl class="mt-3 space-y-2 text-sm">
            <div class="flex justify-between gap-2">
              <dt class="text-[var(--mh-muted)]">Perancang</dt>
              <dd class="font-semibold text-[var(--mh-text)]">Muhammad Fadel Fuadi</dd>
            </div>
            <div class="flex justify-between gap-2">
              <dt class="text-[var(--mh-muted)]">NIM / Kelas</dt>
              <dd class="font-semibold text-[var(--mh-text)]">11251044 &middot; Desain Web B</dd>
            </div>
            <div class="flex justify-between gap-2">
              <dt class="text-[var(--mh-muted)]">Institusi</dt>
              <dd class="font-semibold text-[var(--mh-text)]">Informatika ITK</dd>
            </div>
          </dl>
        </div>
      </aside>
    </section>

    <!-- Contact / Submit Tournament Proposal Form -->
    <section aria-labelledby="contact-section-heading" class="mh-card rounded-md p-5 sm:p-7">
      <div class="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2 id="contact-section-heading" class="text-3xl font-extrabold uppercase text-[var(--mh-text)]">
            Publikasikan Turnamen atau Kirim Masukan
          </h2>
          <p class="mt-2 text-sm leading-relaxed text-[var(--mh-muted)]">
            Punya agenda turnamen MLBB di kafe, kampus, atau komunitas area Balikpapan dan Kaltim? Kirimkan detail acaranya lewat formulir ini agar bisa ditayangkan oleh Admin, atau kirim masukan untuk pengembangan MabarHub.
          </p>
        </div>

        <div class="lg:col-span-7">
          <div
            v-if="sentSuccess"
            class="mb-4 flex items-start gap-3 rounded-md border border-[var(--mh-success)] bg-[var(--mh-success-soft)] p-4 text-sm"
          >
            <i class="fa-solid fa-circle-check mt-0.5 text-[var(--mh-success)]" aria-hidden="true"></i>
            <div>
              <p class="font-bold text-[var(--mh-text)]">Pesan berhasil dikirim</p>
              <p class="mt-0.5 text-[var(--mh-muted)]">
                Terima kasih sudah menghubungi MabarHub. Tim pengelola akan meninjau info turnamen atau masukan kamu.
              </p>
            </div>
          </div>

          <form novalidate class="space-y-4" @submit.prevent="handleContactSubmit">
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label for="contact-name" class="mb-1 block text-sm font-semibold text-[var(--mh-text)]">
                  Nama Lengkap / Panitia <span class="text-[var(--mh-danger)]" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  v-model="contactForm.name"
                  type="text"
                  required
                  autocomplete="name"
                  class="mh-input text-sm"
                  placeholder="Nama kamu atau nama komunitas"
                  :aria-invalid="contactErrors.name ? 'true' : 'false'"
                />
                <p v-if="contactErrors.name" class="mt-1 flex items-center gap-1.5 text-xs font-semibold text-[var(--mh-danger)]">
                  <i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i>
                  <span>{{ contactErrors.name }}</span>
                </p>
              </div>

              <div>
                <label for="contact-email" class="mb-1 block text-sm font-semibold text-[var(--mh-text)]">
                  Email Kontak <span class="text-[var(--mh-danger)]" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-email"
                  v-model="contactForm.email"
                  type="email"
                  required
                  autocomplete="email"
                  class="mh-input text-sm"
                  placeholder="nama@email.com"
                  :aria-invalid="contactErrors.email ? 'true' : 'false'"
                />
                <p v-if="contactErrors.email" class="mt-1 flex items-center gap-1.5 text-xs font-semibold text-[var(--mh-danger)]">
                  <i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i>
                  <span>{{ contactErrors.email }}</span>
                </p>
              </div>
            </div>

            <div>
              <label for="contact-message" class="mb-1 block text-sm font-semibold text-[var(--mh-text)]">
                Detail Turnamen atau Pesan <span class="text-[var(--mh-danger)]" aria-hidden="true">*</span>
              </label>
              <textarea
                id="contact-message"
                v-model="contactForm.message"
                rows="4"
                required
                class="mh-input text-sm"
                placeholder="Tuliskan nama turnamen, tanggal, lokasi venue, prize pool, atau saran perbaikan untuk MabarHub."
                :aria-invalid="contactErrors.message ? 'true' : 'false'"
              ></textarea>
              <p v-if="contactErrors.message" class="mt-1 flex items-center gap-1.5 text-xs font-semibold text-[var(--mh-danger)]">
                <i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i>
                <span>{{ contactErrors.message }}</span>
              </p>
            </div>

            <div class="flex justify-end">
              <button
                type="submit"
                class="mh-btn-primary inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-bold"
              >
                <i class="fa-regular fa-paper-plane" aria-hidden="true"></i>
                <span>Kirim Pesan</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>
