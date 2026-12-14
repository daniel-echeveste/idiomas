import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Published at https://daniel-echeveste.github.io/idiomas/
// If you rename the GitHub repo, change `base` to match.
export default defineConfig({
  base: "/idiomas/",
  plugins: [react(), tailwindcss()],
});
