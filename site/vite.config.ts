import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig } from "vite";

// lasavia.com: the public site, built from the UCL's layouts. See CLAUDE.md → "Website".
export default defineConfig({
	root: import.meta.dirname,
	plugins: [react(), tailwindcss()],
	resolve: {
		alias: { "@": path.resolve(import.meta.dirname, "../src") },
	},
	build: {
		outDir: "dist",
		emptyOutDir: true,
	},
});
