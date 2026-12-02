<template>
  <footer class="mt-14 border-t border-[var(--mh-border)] bg-[var(--mh-surface)]">
    <div class="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-8 md:flex-row md:items-center md:justify-between lg:px-8">
      <div>
        <div class="flex items-center gap-2">
          <span class="inline-block h-5 w-1.5 bg-[var(--mh-accent)]" aria-hidden="true"></span>
          <span class="font-display text-xl font-extrabold tracking-wide uppercase text-[var(--mh-text)]">
            MabarHub
          </span>
        </div>
        <p class="mt-1.5 max-w-md text-sm text-[var(--mh-muted)]">
          Papan pencarian rekan tim MLBB berbasis role dan bracket rank, serta direktori turnamen komunitas area Balikpapan dan Kalimantan Timur.
        </p>
      </div>

      <nav aria-label="Tautan halaman footer" class="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
        <RouterLink to="/" class="py-1 text-[var(--mh-muted)] hover:text-[var(--mh-text)] hover:underline">
          Beranda
        </RouterLink>
        <RouterLink to="/lfg" class="py-1 text-[var(--mh-muted)] hover:text-[var(--mh-text)] hover:underline">
          Cari Party
        </RouterLink>
        <RouterLink to="/turnamen" class="py-1 text-[var(--mh-muted)] hover:text-[var(--mh-text)] hover:underline">
          Turnamen
        </RouterLink>
        <RouterLink to="/admin" class="py-1 text-[var(--mh-muted)] hover:text-[var(--mh-text)] hover:underline">
          Admin
        </RouterLink>
        <RouterLink to="/about" class="py-1 text-[var(--mh-muted)] hover:text-[var(--mh-text)] hover:underline">
          Tentang
        </RouterLink>
      </nav>
    </div>

    <div class="border-t border-[var(--mh-border)] px-6 py-4 lg:px-8">
      <div class="mx-auto flex max-w-6xl flex-col gap-1 text-xs text-[var(--mh-muted)] sm:flex-row sm:items-center sm:justify-between">
        <p>Tugas Besar Desain Web, Program Studi Informatika ITK</p>
        <p>Muhammad Fadel Fuadi (11251044) &middot; Kelas Desain Web B</p>
      </div>
    </div>
  </footer>
</template>
