import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "hostApp",
      remotes: {
        remoteApp: "https://remote-app-669d9.web.app/assets/remoteEntry.js",
      },
      shared: ["react", "react-dom"],
    }),
  ],
});
 