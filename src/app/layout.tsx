import type { Metadata, Viewport } from "next";
import { Heebo } from "next/font/google";
import Providers from "./providers";
import OfflineBanner from "@/components/OfflineBanner";
import "./globals.css";

const heebo = Heebo({
  subsets: ["hebrew", "latin"],
  variable: "--font-heebo",
  display: "swap",
  weight: ["400", "500", "700", "800", "900"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#3B82F6",
};

export const metadata: Metadata = {
  title: "Privetik – רוסית לילדים",
  description: "רוסית לילדים — לומדים לקרוא דרך אותיות, הברות ומשחקים",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    title: "Privetik",
    statusBarStyle: "default",
  },
  icons: {
    icon: [
      { url: "/api/icon?size=32", sizes: "32x32", type: "image/png" },
      { url: "/api/icon?size=192", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/api/icon?size=180", sizes: "180x180", type: "image/png" }],
  },
  other: {
    "mobile-web-app-capable": "yes",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl" className={heebo.variable}>
      <body className="min-h-screen bg-[#fffbf5] font-heebo overflow-x-hidden">
        <OfflineBanner />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
