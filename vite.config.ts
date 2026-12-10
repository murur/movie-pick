import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // 브라우저의 /api 요청을 8000번 포트의 Python 서버로 전달합니다.
    proxy: {
      "/api": "http://[::1]:8000",
    },
  },
});
