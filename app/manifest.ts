import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Leme Odontologia",
    short_name: "Leme",
    description: "Implantes, estética e clínica geral em Taubaté e Tremembé.",
    start_url: "/",
    display: "standalone",
    background_color: "#09080D",
    theme_color: "#8B3DFF",
    icons: [
      {
        src: "/icon.png",
        sizes: "501x501",
        type: "image/png",
      },
    ],
  };
}
