export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "Vite + HeroUI",
  description: "Make beautiful websites regardless of your design experience.",
  navItems: [
     {
      label: "Cara Penggunaan",
      href: "/penggunaan",
    },
    {
      label: "Prediksi Ikan",
      href: "/prediksi-ikan",
    },
    {
      label: "Hasil Prediksi",
      href: "/hasil-prediksi",
    },
    {
      label: "Tentang",
      href: "/about",
    },
  ],
  navMenuItems: [
    {
      label: "Cara Penggunaan",
      href: "/penggunaan",
    },
    {
      label: "Prediksi Ikan",
      href: "/prediksi-ikan",
    },
    {
      label: "Hasil Prediksi",
      href: "/hasil-prediksi",
    },
    {
      label: "Tentang",
      href: "/about",
    },
  ],
  links: {
    github: "https://github.com/heroui-inc/heroui",
    twitter: "https://twitter.com/hero_ui",
    docs: "https://heroui.com",
    discord: "https://discord.gg/9b6yyZKmH4",
    sponsor: "https://patreon.com/jrgarciadev",
  },
};
