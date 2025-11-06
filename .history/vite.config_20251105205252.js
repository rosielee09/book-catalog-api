import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
	plugins: [react()],

	server: {
		proxy: {
			// Any request starting with /api will be proxied
			"/api": {
				target: "https://api.itbook.store",
				changeOrigin: true, // Needed for virtual hosted sites
				rewrite: (path) => path.replace(/^\/api/, ""), // Removes /api from the path
			},
		},
	},
});
