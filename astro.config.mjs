import { defineConfig } from "astro/config";

// Para publicar em https://SEU-USUARIO.github.io/NOME-DO-REPO:
// defina `site` e `base` abaixo (ou use as variáveis de ambiente no workflow do GitHub Actions).
const site = process.env.SITE_URL || "https://exemplo.github.io";
const base = process.env.BASE_PATH || "/";

export default defineConfig({
  site,
  base,
  output: "static",
});

