import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// host: true exposes a network URL (e.g. http://192.168.x.x:5173)
// so the game can be opened directly on a phone during local testing.
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
  },
});
