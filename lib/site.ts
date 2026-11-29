export const site = {
  name: "Rozana Expence",
  title: "Rozana Expence",
  description:
    "Rozana Expence is an open-source vinext app on Cloudflare Workers. It has a guestbook demo that runs in the browser.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:5173",
  repository: "https://github.com/itsyasirkhandev/daily-expence-tracker",
  keywords: [
    "vinext",
    "Cloudflare Workers",
    "shadcn/ui",
    "Tailwind CSS",
    "Vite+",
    "Next.js on Cloudflare",
  ],
} as const;
