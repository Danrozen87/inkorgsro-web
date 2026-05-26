import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Inkorgsro – AI som besvarar info@ åt svenska småföretag',
  description: 'Drunknar du i info@? Vi är ett AI-team som skriver svenska svarsutkast på din mejl, i din ton. Gratis backlog-rensning som första intryck.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sv">
      <body>{children}</body>
    </html>
  );
}
