import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

/** Available theme identifiers */
export type ThemeId = 'dark' | 'light'

interface ThemeState {
  current: ThemeId
}

const STORAGE_KEY = 'cosmos-theme'

/** Read persisted theme from localStorage, fall back to 'dark'. */
function loadTheme(): ThemeId {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved && isValidTheme(saved)) return saved as ThemeId
  return 'dark'
}

function isValidTheme(value: string): value is ThemeId {
  return ['dark', 'light'].includes(value)
}

/** Apply theme to the HTML element so CSS vars take effect. */
export function applyTheme(theme: ThemeId): void {
  document.documentElement.setAttribute('data-theme', theme)
}

const initialTheme = loadTheme()
applyTheme(initialTheme)

const themeSlice = createSlice({
  name: 'theme',
  initialState: { current: initialTheme } as ThemeState,
  reducers: {
    setTheme(state, action: PayloadAction<ThemeId>) {
      state.current = action.payload
      localStorage.setItem(STORAGE_KEY, action.payload)
      applyTheme(action.payload)
    },
  },
})

export const { setTheme } = themeSlice.actions
export default themeSlice.reducer
