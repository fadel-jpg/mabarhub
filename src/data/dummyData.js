// Data dummy awal berbentuk Array of Objects (pengganti database untuk Front-End SPA)

export const MLBB_ROLES = [
  { id: 'EXP Lane', short: 'EXP', label: 'EXP Lane' },
  { id: 'Jungler', short: 'JGL', label: 'Jungler' },
  { id: 'Mid Lane', short: 'MID', label: 'Mid Lane' },
  { id: 'Gold Lane', short: 'GLD', label: 'Gold Lane' },
  { id: 'Roamer', short: 'ROAM', label: 'Roamer' },
]

export const RANK_TIERS = [
  'Epic',
  'Legend',
  'Mythic',
  'Honor',
  'Glory',
  'Immortal 100-199',
  'Immortal 200-299',
  'Immortal 300-500',
  'Immortal 500++',
]

export const DURATION_OPTIONS = [
  { value: 3, label: '3 Jam' },
  { value: 6, label: '6 Jam' },
  { value: 12, label: '12 Jam' },
  { value: 24, label: '24 Jam' },
]

export const TOURNAMENT_REGIONS = ['Balikpapan', 'Samarinda', 'Online / Regional']

export const TOURNAMENT_FORMATS = ['BO1', 'BO3', 'BO1 / Final BO3', 'Sistem Gugur (BO3)']

const now = Date.now()
const HOUR = 60 * 60 * 1000

export function createInitialParties() {
  const baseTime = Date.now()
  return [
    {
      id: 101,
      ign: 'Benzz',
      rolesNeeded: ['Roamer'],
      filledSlots: 4,
      maxSlots: 5,
      rank: 'Immortal 200-299',
      durationHours: 3,
      discord: 'benzz.bpn',
      notes: 'Butuh Roam inisiator buat cover Gold Lane, gas push 5-man malam ini wajib on mic.',
      status: 'open',
      createdAt: new Date(baseTime - 35 * 60 * 1000).toISOString(),
      expiresAt: new Date(baseTime + 2.4 * HOUR).toISOString(),
    },
    {
      id: 102,
      ign: 'LinaX',
      rolesNeeded: ['Mid Lane', 'EXP Lane'],
      filledSlots: 3,
      maxSlots: 5,
      rank: 'Immortal 100-199',
      durationHours: 6,
      discord: 'linax_mlbb',
      notes: 'Cari Mid dan EXP yang paham rotasi turtle pertama, anti toxic dan siap scrim.',
      status: 'open',
      createdAt: new Date(baseTime - 90 * 60 * 1000).toISOString(),
      expiresAt: new Date(baseTime + 4.5 * HOUR).toISOString(),
    },
    {
      id: 103,
      ign: 'ShadowFox',
      rolesNeeded: ['Gold Lane'],
      filledSlots: 4,
      maxSlots: 5,
      rank: 'Glory',
      durationHours: 12,
      discord: 'shadowfox#4410',
      notes: 'Butuh Gold Laner konsisten jaga positioning late game, minimal WR 58%.',
      status: 'open',
      createdAt: new Date(baseTime - 2 * HOUR).toISOString(),
      expiresAt: new Date(baseTime + 10 * HOUR).toISOString(),
    },
    {
      id: 104,
      ign: 'ValzKaltim',
      rolesNeeded: ['Jungler'],
      filledSlots: 4,
      maxSlots: 5,
      rank: 'Immortal 500++',
      durationHours: 3,
      discord: 'valzkaltim',
      notes: 'Lobby high stars buat latihan persiapan turnamen lokal Balikpapan, wajib SS profil.',
      status: 'open',
      createdAt: new Date(baseTime - 25 * 60 * 1000).toISOString(),
      expiresAt: new Date(baseTime + 2.6 * HOUR).toISOString(),
    },
    {
      id: 105,
      ign: 'FadelWave',
      rolesNeeded: ['EXP Lane', 'Roamer'],
      filledSlots: 3,
      maxSlots: 5,
      rank: 'Honor',
      durationHours: 6,
      discord: 'dell_wavee',
      notes: 'Push santai tapi objektif bareng anak kampus ITK, bebas hero asal kompak.',
      status: 'open',
      createdAt: new Date(baseTime - 45 * 60 * 1000).toISOString(),
      expiresAt: new Date(baseTime + 5.2 * HOUR).toISOString(),
    },
    {
      id: 106,
      ign: 'Krezikiller',
      rolesNeeded: ['Mid Lane'],
      filledSlots: 5,
      maxSlots: 5,
      rank: 'Immortal 300-500',
      durationHours: 3,
      discord: 'krezikiller.id',
      notes: 'Slot sudah penuh, terima kasih yang sudah join di Discord.',
      status: 'closed',
      createdAt: new Date(baseTime - 3 * HOUR).toISOString(),
      expiresAt: new Date(baseTime + 0.5 * HOUR).toISOString(),
    },
  ]
}

export function createInitialTournaments() {
  return [
    {
      id: 1,
      title: 'Balikpapan Community Cup S1',
      region: 'Balikpapan',
      mode: 'Offline',
      date: '2026-12-05',
      dateDisplay: '5 - 6 Desember 2026',
      location: 'Food Court Grand City, Balikpapan',
      entryFee: 'Rp 50.000 / Tim',
      prizePool: 'Rp 5.000.000',
      format: 'Sistem Gugur (BO3)',
      registeredTeams: 12,
      maxTeams: 16,
      organizer: 'Komunitas MLBB Balikpapan',
      registerUrl: 'https://wa.me/6281200001044?text=Halo%20Panitia%20Balikpapan%20Community%20Cup%20S1',
      poster: '',
      description:
        'Turnamen komunitas MLBB terbuka untuk seluruh tim di Balikpapan dan Kalimantan Timur. Babak penyisihan menggunakan sistem gugur BO1, lalu Semifinal dan Grand Final memakai format BO3. Wajib hadir saat Technical Meeting.',
    },
    {
      id: 2,
      title: 'ITK Esports Championship 2026',
      region: 'Balikpapan',
      mode: 'Offline',
      date: '2026-12-12',
      dateDisplay: '12 - 13 Desember 2026',
      location: 'Auditorium Kampus ITK, Karang Joang',
      entryFee: 'Rp 40.000 / Tim',
      prizePool: 'Rp 3.500.000',
      format: 'BO3',
      registeredTeams: 10,
      maxTeams: 16,
      organizer: 'UKM Esports & HMTI ITK',
      registerUrl: 'https://wa.me/6281200001044?text=Daftar%20ITK%20Esports%20Championship%202026',
      poster: '',
      description:
        'Kompetisi MLBB antar mahasiswa Kalimantan Timur yang digelar langsung di Auditorium ITK. Terbuka untuk tim kampus maupun campuran mahasiswa aktif dengan verifikasi KTM saat pendaftaran.',
    },
    {
      id: 3,
      title: 'Mahakam MLBB Arena S2',
      region: 'Samarinda',
      mode: 'Offline',
      date: '2026-12-19',
      dateDisplay: '19 - 20 Desember 2026',
      location: 'Kopi Tepian, Samarinda',
      entryFee: 'Rp 75.000 / Tim',
      prizePool: 'Rp 7.500.000',
      format: 'BO3',
      registeredTeams: 15,
      maxTeams: 16,
      organizer: 'Mahakam Esports Collective',
      registerUrl: 'https://wa.me/6281200001044?text=Daftar%20Mahakam%20MLBB%20Arena%20S2',
      poster: '',
      description:
        'Turnamen kedai kopi regional Kalimantan Timur dengan format Double Elimination mulai babak 8 besar. Tersedia area nonton bareng dan live caster di venue Kopi Tepian.',
    },
    {
      id: 4,
      title: 'Kaltim Fast Cup Weekend #14',
      region: 'Online / Regional',
      mode: 'Online',
      date: '2026-11-29',
      dateDisplay: '29 November 2026',
      location: 'Online (Custom Draft Pick Room)',
      entryFee: 'Rp 25.000 / Tim',
      prizePool: 'Rp 1.500.000',
      format: 'BO1 / Final BO3',
      registeredTeams: 20,
      maxTeams: 32,
      organizer: 'Borneo Scrim Network',
      registerUrl: 'https://wa.me/6281200001044?text=Daftar%20Kaltim%20Fast%20Cup%2014',
      poster: '',
      description:
        'Turnamen kilat satu hari penuh secara online khusus pemain dan squad asal Kalimantan Timur. Cocok untuk pemanasan tim baru hasil pencarian party di MabarHub.',
    },
  ]
}

export const initialParties = createInitialParties()
export const initialTournaments = createInitialTournaments()

// Helper untuk menandai rank tier tinggi yang memakai aksen Mythic Gold
export function isHighRank(rank) {
  return typeof rank === 'string' && (rank.startsWith('Immortal') || rank === 'Glory')
}

export const _bootTimestamp = now
