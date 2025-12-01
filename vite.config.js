import { fileURLToPath, URL } from "node:url";

import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vueDevTools from "vite-plugin-vue-devtools";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
	plugins: [vue(), vueDevTools(), tailwindcss()],
	resolve: {
		alias: {
			"@": fileURLToPath(new URL("./src", import.meta.url)),
		},
	},
	server: {
		proxy: {
			// On dit à Vite : toutes les requêtes qui commencent par /api
			// doivent être redirigées vers le serveur Nuxt.
			"/api": {
				target: "http://localhost:3000", // L'adresse de votre serveur Nuxt
				changeOrigin: true, // Nécessaire pour que le proxy fonctionne correctement
			},
		},
	},
	test: {
		environment: "jsdom",
		globals: true,
	},
});
