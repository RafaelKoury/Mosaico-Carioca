import type { Metadata } from 'next';
import './globals.css';
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { Toaster } from '@/components/ui/toaster';
import { FirebaseErrorListener } from '@/components/FirebaseErrorListener';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Mosaico Carioca - Herança em Peças',
  description: 'Um jogo de quebra-cabeça educativo sobre os bens tombados do Rio de Janeiro.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br" className="dark h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=PT+Sans:wght@400;700&family=Lustria&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background min-h-full relative overflow-x-hidden">
        <FirebaseClientProvider>
          {/* Background Image - Full Screen Coverage */}
          <div className="fixed inset-0 z-[-1] pointer-events-none w-full h-full overflow-hidden bg-black">
            <Image
              src="https://drive.google.com/thumbnail?id=1m_XPZ0IY4yFs8Yu7GEDYNcFneUIsJRuH&sz=w1600"
              alt="Plano de fundo histórico do Rio de Janeiro"
              fill
              className="object-cover opacity-25"
              priority
              aria-hidden="true"
            />
          </div>

          <div className="relative z-10 w-full min-h-screen">
            {children}
          </div>

          {/* Institutional Logos (Fixed Global - Top) */}
          <div className="fixed top-4 left-4 md:top-6 md:left-8 z-50 pointer-events-none opacity-60 transition-opacity hover:opacity-100">
            <Image
              src="https://drive.google.com/thumbnail?id=1DVWcBVhVpMvIYsLcGKWF0dlP2H4890Wt&sz=w400"
              alt="Logotipo institucional Mosaico Carioca"
              width={60}
              height={30}
              className="object-contain w-[50px] md:w-[70px]"
            />
          </div>

          <div className="fixed top-4 right-4 md:top-6 md:right-8 z-50 pointer-events-none opacity-60 transition-opacity hover:opacity-100">
            <Image
              src="https://drive.google.com/thumbnail?id=1pyP4DOjaEO29czt3CTo_JCkpPPm0vKSy&sz=w400"
              alt="Logotipo secundário Mosaico Carioca"
              width={90}
              height={45}
              className="object-contain w-[75px] md:w-[110px]"
            />
          </div>

          <FirebaseErrorListener />
          <Toaster />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
