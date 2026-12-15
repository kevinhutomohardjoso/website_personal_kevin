import type { Metadata } from "next";
import { Barlow_Condensed, Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import "./globals.css";

const fontDisplay = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const fontBody = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const fontEditorial = Newsreader({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-editorial",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kevin Hutomo Hardjoso — Portofolio Profesional",
  description:
    "Website portofolio pribadi Kevin Hutomo Hardjoso — profesional di bidang administrasi, pengelolaan data, penagihan, dan monitoring operasional.",
  icons: {
    icon: "/images/kevin-logo.png",
    apple: "/images/kevin-logo.png",
  },
  openGraph: {
    title: "Kevin Hutomo Hardjoso — Portofolio Profesional",
    description:
      "Pengalaman kerja, kompetensi, pendidikan, dan sertifikasi Kevin Hutomo Hardjoso.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-theme="dark"
      suppressHydrationWarning
      className={`${fontDisplay.variable} ${fontBody.variable} ${fontEditorial.variable}`}
    >
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
