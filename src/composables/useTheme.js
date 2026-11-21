import { ref } from 'vue'

const STORAGE_KEY = 'mabarhub-theme'

function readInitialTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // Ignore storage access errors in private contexts
  }
  return 'dark'
}

const theme = ref(readInitialTheme())

function applyTheme(nextTheme) {
  const isDark = nextTheme !== 'light'
  theme.value = isDark ? 'dark' : 'light'

  if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle('dark', isDark)
    const meta = document.querySelector('meta[name="color-scheme"]')
    if (meta) {
      meta.setAttribute('content', theme.value)
    }
  }

  try {
    localStorage.setItem(STORAGE_KEY, theme.value)
  } catch {
    // Theme still applies in memory even if persistence is blocked
  }
}

if (typeof window !== 'undefined') {
  applyTheme(theme.value)
  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY && (event.newValue === 'light' || event.newValue === 'dark')) {
      applyTheme(event.newValue)
    }
  })
}

export function useTheme() {
  function toggleTheme() {
    applyTheme(theme.value === 'dark' ? 'light' : 'dark')
  }

  return {
    theme,
    toggleTheme,
    setTheme: applyTheme,
  }
}
