import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { VisualEditsMessenger } from "orchids-visual-edits";
import { AuthProvider } from "@/lib/auth";
import { ThemeProvider } from "@/lib/theme";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://archion.io'),
  title: {
    default: 'ARCHION – The AI-Powered Architecture Competition Platform',
    template: '%s | ARCHION',
  },
  description: 'Archion connects visionary architects with landmark projects through AI-powered competitions. From concept to commission — where great design gets built.',
  keywords: ['architecture', 'competitions', 'design', 'AI', 'architects', 'commissions', 'archion'],
  authors: [{ name: 'ARCHION' }],
  creator: 'ARCHION',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://archion.io',
    siteName: 'ARCHION',
    title: 'ARCHION – The AI-Powered Architecture Competition Platform',
    description: 'Archion connects visionary architects with landmark projects through AI-powered competitions. From concept to commission — where great design gets built.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ARCHION – The AI-Powered Architecture Competition Platform',
    description: 'Where great design competes to be built.',
    creator: '@archion_hq',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${GeistSans.variable} ${GeistMono.variable} ${cormorant.variable} antialiased`}
      >
        <ThemeProvider>
          <AuthProvider>
            {children}
          </AuthProvider>
        </ThemeProvider>
        <VisualEditsMessenger />
      </body>
    </html>
  );
}
