// K:/Portafolio/coffe-shop/astro.config.mjs

import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import react from "@astrojs/react";
import icon from "astro-icon"; // <-- 🟢 ¡AGREGAR ESTA LÍNEA!

// (Asegúrate de que la línea de Google Labs/internalPlugin haya sido eliminada)

export default defineConfig({
  integrations: [
    tailwind(),
    react(),
    icon({}), // La variable 'icon' ahora está definida
  ],
  // ...
});
