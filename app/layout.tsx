import type { Metadata } from "next";
import {
  League_Spartan,
  Gayathri,
  Poppins,
  Cinzel,
  Didact_Gothic,
  Domine,
} from "next/font/google";
import "./globals.css";

const leagueSpartan = League_Spartan({
  variable: "--font-league-spartan",
  subsets: ["latin"],
  weight: ["400", "600"],
});

const gayathri = Gayathri({
  variable: "--font-gayathri",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400"],
});

const didactGothic = Didact_Gothic({
  variable: "--font-didact-gothic",
  subsets: ["latin"],
  weight: ["400"],
});

const domine = Domine({
  variable: "--font-domine",
  subsets: ["latin"],
  weight: ["700"],
});

export const metadata: Metadata = {
  title: "Simonne Savassi | Terapia Quântica",
  description:
    "Onde ciência, consciência e energia se encontram para alinhar energia, emoções e mente, promovendo bem-estar e clareza.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${leagueSpartan.variable} ${gayathri.variable} ${poppins.variable} ${cinzel.variable} ${didactGothic.variable} ${domine.variable} antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
