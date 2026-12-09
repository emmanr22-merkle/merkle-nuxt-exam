// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["~/assets/main.scss"],
  routeRules: {
    "/api/v1/**": { proxy: "http://localhost:8000/api/v1/**" },
    "/media/**": { proxy: "http://localhost:8000/media/**" },
  },
});
