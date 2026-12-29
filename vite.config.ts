/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { offline } from './scripts/build-offline'

export default defineConfig({
  plugins: [react(), offline()],
  test: { include: ['src/**/*.test.ts'] },
})
