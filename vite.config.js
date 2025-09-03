import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  server: {
    host: true, // дозволяє доступ ззовні
    port: 8000, // можна змінити на свій
    allowedHosts: [
      "07d0c3cef62f.ngrok-free.app", // твій ngrok-домен
    ],
  },
  plugins: [react()],
});
