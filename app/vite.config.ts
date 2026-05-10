import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { boneyardPlugin } from 'boneyard-js/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Auto-captures skeletons on dev start + every HMR update.
    // Only runs in dev — production builds are unaffected.
    boneyardPlugin(),
  ],
})
