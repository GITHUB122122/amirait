import { Anybody, Newsreader, JetBrains_Mono } from 'next/font/google';
import 'lenis/dist/lenis.css';
import './globals.css';
import './site.css';

const display = Anybody({ subsets: ['latin'], axes: ['wdth'], variable: '--f-display', display: 'swap' });
const serif = Newsreader({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--f-serif', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--f-mono', display: 'swap' });

const title = 'Amirait | Website design, development and digital marketing';
const description =
  'Amirait is a website design and development company in Dehradun, India. We design, build and market websites and apps that help businesses grow.';

// Admin changes refresh pages at once (lib/admin/api.js). This catches anything changed directly in the database.
export const revalidate = 600;

export const metadata = {
  metadataBase: new URL('https://www.amirait.com'),
  title: { default: title, template: '%s | Amirait' },
  description,
  openGraph: { title, description, url: '/', siteName: 'Amirait', type: 'website', locale: 'en_IN' },
  twitter: { card: 'summary_large_image', title, description, site: '@AmiraitGlobal' },
};

export const viewport = { themeColor: '#eff1f6' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
