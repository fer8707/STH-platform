import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";
import type { Metadata } from "next";
import ThemeRegistry from "@/lib/ThemeRegistry";
import { LanguageProvider } from "@/lib/i18n";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "STHAC - Science Tech and Humanities AC",
  description: "Association for Science, Technology and Humanities",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <ThemeRegistry>
          <LanguageProvider>
            <Navbar />
            <main>
              {children}
              <Footer />
            </main>
          </LanguageProvider>
        </ThemeRegistry>
      </body>
    </html>
  );
}