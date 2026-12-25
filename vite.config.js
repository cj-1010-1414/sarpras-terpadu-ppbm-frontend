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
    blogKerjaBakti: resolve(
      import.meta.dirname,
      "pages/blog-kerja-bakti/index.html",
    ),
    laporanKebutuhanLapangan: resolve(
      import.meta.dirname,
      "pages/laporan-kebutuhan-lapangan/index.html",
    ),
    ruangArea: resolve(import.meta.dirname, "pages/ruang-area/index.html"),
    peralatanPerlengkapan: resolve(
      import.meta.dirname,
      "pages/peralatan-perlengkapan/index.html",
    ),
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

    // authentication
    daftar: resolve(import.meta.dirname, "pages/daftar/index.html"),
    masuk: resolve(import.meta.dirname, "pages/masuk/index.html"),
    ubahPassword: resolve(
      import.meta.dirname,
      "pages/ubah-password/index.html",
    ),
    lupaPassword: resolve(
      import.meta.dirname,
      "pages/lupa-password/index.html",
    ),

    // components
    navbar: resolve(import.meta.dirname, "components/navbar/index.html"),
    footer: resolve(import.meta.dirname, "components/footer/index.html"),
    toast: resolve(import.meta.dirname, "components/toast/index.html"),
    alert: resolve(import.meta.dirname, "components/alert/index.html"),
  },

  devtools: false,
});
