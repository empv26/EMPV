import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { researchNotesIndexPlugin } from "./scripts/vite-research-notes-index.mjs";

export default defineConfig({
  base: "/EMPV/",
  plugins: [react(), researchNotesIndexPlugin()],
});
