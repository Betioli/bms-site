import type {NextConfig} from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    remotePatterns: [
      {hostname: "clinicainove.github.io"},
      {hostname: "bomjesusgas.github.io"},
      {hostname: "vidracariakibox.github.io"},
      {hostname: "alyaravidracaria.github.io"},
      {hostname: "vidracariamontabox.vercel.app"},
      {hostname: "esqualitaluminio.github.io"},
      {hostname: "mecanicadodavid.github.io"},
      {hostname: "betioli.github.io/Dr-Carlos-Lacerda"},
      {hostname: "raphaelavetcardio.github.io"},
      {hostname: "tfaguincho.github.io"},
      {hostname: "dradaianebalestrieiro.github.io"},
      {hostname: "eletrode.github.io"},
    ],
  },
};

export default nextConfig;
