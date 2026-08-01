import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Dockerfile.dev sets IN_DOCKER — there is no browser to open in a container,
// and bind mounts drop the inotify events the default watcher relies on.
const inDocker = !!process.env.IN_DOCKER;

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: !inDocker,
    host: inDocker ? true : undefined,
    watch: inDocker ? { usePolling: true, interval: 300 } : undefined,
  },
});
