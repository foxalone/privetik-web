import type { Metadata } from "next";
import { Heebo } from "next/font/google";
import Providers from "./providers";
import "./globals.css";

const heebo = Heebo({
  subsets: ["hebrew", "latin"],
  variable: "--font-heebo",
  display: "swap",
  weight: ["400", "500", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "פריבטיק – רוסית לילדים",
  description: "רוסית לילדים, שיעור אחד קטן בכל פעם",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🐻</text></svg>",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl" className={heebo.variable}>
      <body className="min-h-screen bg-[#fffbf5] font-heebo">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
