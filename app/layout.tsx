import type { Metadata } from 'next';
import { DM_Sans, Space_Grotesk } from 'next/font/google';
import 'lenis/dist/lenis.css';
import './globals.css';
import { SITE_NAME } from '@/data/site';

const bodyFont = DM_Sans({ subsets: ['latin'], variable: '--font-dm', display: 'swap' });
const displayFont = Space_Grotesk({ subsets: ['latin'], variable: '--font-space', display: 'swap' });

export const metadata: Metadata = {
  title: `${SITE_NAME} — Your parcel zone buddy`,
  description: `A little help, right when your parcel lands. ${SITE_NAME} connects VIT Bhopal students for trusted campus parcel pickups.`,
  openGraph: { title: `${SITE_NAME} — Your parcel zone buddy`, description: 'Skip the walk. Help each other get the goods.', type: 'website' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${bodyFont.variable} ${displayFont.variable}`}>{children}</body></html>;
}
