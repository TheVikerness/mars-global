import { defineConfig } from 'vite'

// Keep the static site portable between localhost and a GitHub project subpath.
export default defineConfig({ base: './' })
