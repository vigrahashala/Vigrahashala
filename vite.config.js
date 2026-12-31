import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Built code goes to /app, because public/assets already holds pictures.
export default defineConfig({ plugins: [react()], build: { assetsDir: 'app', chunkSizeWarningLimit: 700 } });
