import { ref, computed, watch } from 'vue'
import { createInitialParties, createInitialTournaments } from '@/data/dummyData'

const PARTIES_KEY = 'mabarhub-parties-v1'
const TOURNAMENTS_KEY = 'mabarhub-tournaments-v1'

function loadStored(key, fallbackFactory) {
  try {
    const raw = localStorage.getItem(key)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return parsed
    }
  } catch {
    // Fallback cleanly to initial dummy objects
  }
  return fallbackFactory()
}

function loadStoredParties() {
  const loaded = loadStored(PARTIES_KEY, createInitialParties)
  const nowMs = Date.now()
  const HOUR = 60 * 60 * 1000
  // Segarkan durasi otomatis untuk kartu demo bawaan (id 101-106) agar tidak kedaluwarsa saat dibuka di hari presentasi
  return loaded.map((party) => {
    const isDemoSeed = party && party.id >= 101 && party.id <= 106
    const expired = party?.expiresAt && new Date(party.expiresAt).getTime() <= nowMs
    if (isDemoSeed && party.status === 'open' && expired) {
      const hours = Number(party.durationHours) || 3
      return {
        ...party,
        createdAt: new Date(nowMs - 30 * 60 * 1000).toISOString(),
        expiresAt: new Date(nowMs + Math.max(1, hours - 0.5) * HOUR).toISOString(),
      }
    }
    return party
  })
}

const parties = ref(loadStoredParties())
const tournaments = ref(loadStored(TOURNAMENTS_KEY, createInitialTournaments))
const nowTick = ref(Date.now())
const toastMessage = ref('')
let toastTimer = null

if (typeof window !== 'undefined') {
  window.setInterval(() => {
    nowTick.value = Date.now()
  }, 30000)
}

watch(
  parties,
  (val) => {
    try {
      localStorage.setItem(PARTIES_KEY, JSON.stringify(val))
    } catch {
      // Ignore quota errors
    }
  },
  { deep: true }
)

watch(
  tournaments,
  (val) => {
    try {
      localStorage.setItem(TOURNAMENTS_KEY, JSON.stringify(val))
    } catch {
      // Ignore quota errors
    }
  },
  { deep: true }
)

function showToast(message) {
  toastMessage.value = ''
  window.clearTimeout(toastTimer)
  requestAnimationFrame(() => {
    toastMessage.value = message
  })
  toastTimer = window.setTimeout(() => {
    toastMessage.value = ''
  }, 3500)
}

function isPartyExpired(party) {
  if (!party?.expiresAt) return false
  return new Date(party.expiresAt).getTime() <= nowTick.value
}

function getEffectiveStatus(party) {
  if (party.status === 'closed' || party.filledSlots >= party.maxSlots) return 'closed'
  if (isPartyExpired(party)) return 'expired'
  return 'open'
}

function getRemainingTimeLabel(party) {
  const status = getEffectiveStatus(party)
  if (status === 'closed') return 'Slot sudah penuh'
  if (status === 'expired') return 'Durasi berakhir'

  const diffMs = Math.max(0, new Date(party.expiresAt).getTime() - nowTick.value)
  const totalMinutes = Math.ceil(diffMs / 60000)
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60

  if (hours > 0 && minutes > 0) return `Aktif ${hours} jam ${minutes} mnt lagi`
  if (hours > 0) return `Aktif ${hours} jam lagi`
  return `Aktif ${minutes} mnt lagi`
}

export function useMabarStore() {
  const openParties = computed(() =>
    parties.value.filter((party) => getEffectiveStatus(party) === 'open')
  )

  const closedOrExpiredParties = computed(() =>
    parties.value.filter((party) => getEffectiveStatus(party) !== 'open')
  )

  function addParty(payload) {
    const nowMs = Date.now()
    const durationHours = Number(payload.durationHours) || 3
    const rolesNeeded = Array.isArray(payload.rolesNeeded) && payload.rolesNeeded.length > 0
      ? payload.rolesNeeded
      : ['Roamer']
    const maxSlots = 5
    const filledSlots = Math.max(1, Math.min(4, maxSlots - rolesNeeded.length))

    const newParty = {
      id: Date.now(),
      ign: payload.ign.trim(),
      rolesNeeded,
      filledSlots,
      maxSlots,
      rank: payload.rank,
      durationHours,
      discord: payload.discord.trim(),
      notes: payload.notes ? payload.notes.trim() : '',
      status: 'open',
      createdAt: new Date(nowMs).toISOString(),
      expiresAt: new Date(nowMs + durationHours * 60 * 60 * 1000).toISOString(),
    }

    // UC-03 Alur Utama langkah 7: muncul di daftar paling atas pada feed mabar
    parties.value.unshift(newParty)
    nowTick.value = nowMs
    return newParty
  }

  function togglePartyStatus(id) {
    const target = parties.value.find((p) => p.id === id)
    if (!target) return
    if (getEffectiveStatus(target) === 'open') {
      target.status = 'closed'
      target.filledSlots = target.maxSlots
      showToast(`Slot party ${target.ign} ditandai penuh.`)
    } else {
      target.status = 'open'
      target.filledSlots = Math.max(1, target.maxSlots - target.rolesNeeded.length)
      if (isPartyExpired(target)) {
        target.expiresAt = new Date(Date.now() + target.durationHours * 60 * 60 * 1000).toISOString()
      }
      showToast(`Slot party ${target.ign} dibuka kembali.`)
    }
  }

  function deleteParty(id) {
    const target = parties.value.find((p) => p.id === id)
    parties.value = parties.value.filter((p) => p.id !== id)
    if (target) {
      showToast(`Postingan party ${target.ign} telah dihapus.`)
    }
  }

  function getTournamentById(id) {
    return tournaments.value.find((t) => String(t.id) === String(id)) || null
  }

  function formatDateIndonesian(isoDate) {
    if (!isoDate) return ''
    const parsed = new Date(`${isoDate}T00:00:00`)
    if (Number.isNaN(parsed.getTime())) return isoDate
    return parsed.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  }

  function addTournament(payload) {
    const nextId =
      tournaments.value.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1
    const newItem = {
      id: nextId,
      title: payload.title.trim(),
      region: payload.region,
      mode: payload.mode || (payload.region === 'Online / Regional' ? 'Online' : 'Offline'),
      date: payload.date,
      dateDisplay: payload.dateDisplay?.trim() || formatDateIndonesian(payload.date),
      location: payload.location.trim(),
      entryFee: payload.entryFee.trim(),
      prizePool: payload.prizePool.trim(),
      format: payload.format,
      registeredTeams: Number(payload.registeredTeams) || 0,
      maxTeams: Number(payload.maxTeams) || 16,
      organizer: payload.organizer?.trim() || 'Panitia Komunitas Kaltim',
      registerUrl: payload.registerUrl.trim(),
      poster: payload.poster?.trim() || '',
      description: payload.description?.trim() || '',
    }
    tournaments.value.unshift(newItem)
    return newItem
  }

  function updateTournament(id, payload) {
    const index = tournaments.value.findIndex((t) => String(t.id) === String(id))
    if (index === -1) return null
    const existing = tournaments.value[index]
    const updated = {
      ...existing,
      title: payload.title.trim(),
      region: payload.region,
      mode: payload.mode || (payload.region === 'Online / Regional' ? 'Online' : 'Offline'),
      date: payload.date,
      dateDisplay: payload.dateDisplay?.trim() || formatDateIndonesian(payload.date),
      location: payload.location.trim(),
      entryFee: payload.entryFee.trim(),
      prizePool: payload.prizePool.trim(),
      format: payload.format,
      registeredTeams: Number(payload.registeredTeams) || 0,
      maxTeams: Number(payload.maxTeams) || 16,
      organizer: payload.organizer?.trim() || existing.organizer,
      registerUrl: payload.registerUrl.trim(),
      poster: payload.poster?.trim() || '',
      description: payload.description?.trim() || '',
    }
    tournaments.value[index] = updated
    return updated
  }

  function deleteTournament(id) {
    const target = tournaments.value.find((t) => String(t.id) === String(id))
    tournaments.value = tournaments.value.filter((t) => String(t.id) !== String(id))
    if (target) {
      showToast(`Turnamen "${target.title}" telah dihapus.`)
    }
  }

  function resetDemoData() {
    parties.value = createInitialParties()
    tournaments.value = createInitialTournaments()
    nowTick.value = Date.now()
    showToast('Data demo berhasil dikembalikan ke kondisi awal.')
  }

  return {
    parties,
    tournaments,
    openParties,
    closedOrExpiredParties,
    toastMessage,
    showToast,
    isPartyExpired,
    getEffectiveStatus,
    getRemainingTimeLabel,
    addParty,
    togglePartyStatus,
    deleteParty,
    getTournamentById,
    addTournament,
    updateTournament,
    deleteTournament,
    resetDemoData,
  }
}
