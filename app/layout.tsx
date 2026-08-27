import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Descubramos París | Tours con mirada local',
  description:
    'Una guía cercana para descubrir el París que se queda en la memoria.',
  openGraph: {
    title: 'Descubramos París | Tours con mirada local',
    description:
      'Una guía cercana para descubrir el París que se queda en la memoria.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Descubramos París | Tours con mirada local',
    description:
      'Una guía cercana para descubrir el París que se queda en la memoria.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
