import { configureStore } from '@reduxjs/toolkit'
import themeReducer from '@/themes/themeSlice'

/**
 * Central Redux store for Cosmos-Pursuit.
 * New feature slices are added here in Phase 2+.
 */
export const store = configureStore({
  reducer: {
    theme: themeReducer,
  },
})

export type RootState   = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
