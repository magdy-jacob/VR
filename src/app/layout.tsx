import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, Outfit, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-outfit',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://vrproject-mocha.vercel.app'),
  title: 'MetaLeaf — Prism VR Spatial Computing',
  description:
    'Scroll-driven spatial computing showcase for MetaLeaf Prism VR. Dual 4K micro-OLED optics wrapped in obsidian and molten amber.',
  openGraph: {
    title: 'MetaLeaf — Prism VR Spatial Computing',
    description:
      'Dual 4K micro-OLED spatial computing engineered in obsidian carbon and molten amber.',
    siteName: 'MetaLeaf',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MetaLeaf — Prism VR Spatial Computing',
    description:
      'Dual 4K micro-OLED spatial computing engineered in obsidian carbon and molten amber.',
  },
};

export const viewport: Viewport = {
  themeColor: '#070302',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark scroll-smooth ${outfit.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#070302] text-[#faf4ee] antialiased selection:bg-[#ff7a26] selection:text-[#070302]">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#ff7a26] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#070302]"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
