import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "E-Canteen Unpam Viktor",
    short_name: "E-Canteen",
    description:
      "Pesan menu kantin Kampus 2 Universitas Pamulang (Viktor) langsung dari kelas tanpa antre.",
    start_url: "/",
    display: "standalone",
    background_color: "#F5F1EB",
    theme_color: "#1C1C1C",
    lang: "id",
    icons: [
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
