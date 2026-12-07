import { resolve } from "node:path";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss()],

  input: {
    main: resolve(import.meta.dirname, "index.html"),

    // pages
    home: resolve(import.meta.dirname, "pages/home/index.html"),
    ruangArea: resolve(import.meta.dirname, "pages/ruang-area/index.html"),
    peralatan: resolve(import.meta.dirname, "pages/peralatan/index.html"),
    perlengkapan: resolve(import.meta.dirname, "pages/perlengkapan/index.html"),
    prokerKegiatan: resolve(
      import.meta.dirname,
      "pages/proker-kegiatan/index.html",
    ),
    strukturKepengurusan: resolve(
      import.meta.dirname,
      "pages/struktur-kepengurusan/index.html",
    ),
    laporKritikSaran: resolve(
      import.meta.dirname,
      "pages/lapor-kritik-saran/index.html",
    ),
    tentang: resolve(import.meta.dirname, "pages/tentang/index.html"),

    // components
    navbar: resolve(import.meta.dirname, "components/navbar/index.html"),
    footer: resolve(import.meta.dirname, "components/footer/index.html"),
  },

  devtools: false,
});
