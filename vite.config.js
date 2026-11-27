import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({ 
    base: '/the-listening-bench/',
    plugins: [react()]
});
