import { Barlow_Condensed, Barlow, Bebas_Neue } from "next/font/google";
import ClientChrome from "@/components/ClientChrome";
import "./globals.css";

const barlow_condensed = Barlow_Condensed({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const barlow = Barlow({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: "400",
});

export const metadata = {
  title: "Valorant Portfolio",
  description: "A gamified web developer portfolio styled exactly like the Valorant menu.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${barlow_condensed.variable} ${barlow.variable} ${bebas.variable}`}>
        <ClientChrome>
          {children}
        </ClientChrome>
      </body>
    </html>
  );
}
