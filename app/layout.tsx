import '@/styles/global.scss';
import type { Metadata } from 'next';
import { outfit, dmSans } from '@/mui-theme/_muiTheme';
import Providers from './providers';

export const metadata: Metadata = {
  title: 'CycleSmart Tech UI',
  description: "Recycle your tech, we'll pay you cash.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en' className={`${outfit.variable} ${dmSans.variable}`}>
      <body className={dmSans.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
