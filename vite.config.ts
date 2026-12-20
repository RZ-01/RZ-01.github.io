import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({ define: { "process.env.NODE_ENV": JSON.stringify("production") }, plugins: [react(), tailwindcss()], resolve: { alias: { "@": path.resolve(__dirname, "./src") } }, build: { outDir: "glass-dist", emptyOutDir: true, lib: { entry: path.resolve(__dirname, "src/glass-entry.tsx"), name: "GlassUI", formats: ["es"], fileName: () => "glass-ui.js" }, rollupOptions: { output: { assetFileNames: "glass-ui.[ext]" } } } });