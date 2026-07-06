import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-4xl space-y-10 animate-in fade-in zoom-in duration-1000">
        <div className="space-y-4">
          <h1 className="text-6xl md:text-9xl font-headline font-bold text-primary drop-shadow-2xl tracking-tighter">
            Mosaico Carioca
          </h1>
          <p className="text-xl md:text-3xl font-headline italic text-muted-foreground/80">
            Herança em Peças
          </p>
        </div>
        
        <div className="h-px w-32 bg-primary mx-auto opacity-50" />
        
        <p className="text-lg md:text-2xl text-foreground/90 max-w-2xl mx-auto leading-relaxed font-lustria">
          Descubra o Patrimônio Cultural da Cidade Maravilhosa através de quebra-cabeças interativos.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
          <Link href="/gallery">
            <Button size="lg" className="h-16 px-12 text-xl font-bold rounded-full bg-primary text-primary-foreground hover:scale-105 transition-all shadow-xl shadow-primary/20">
              Entrar na Galeria
            </Button>
          </Link>
        </div>

        <div className="pt-16 flex items-center justify-center gap-3 text-muted-foreground text-sm uppercase tracking-[0.2em] font-bold">
          <Sparkles className="w-5 h-5 text-primary animate-pulse" />
          <span>Educação Patrimonial na Web</span>
          <Sparkles className="w-5 h-5 text-primary animate-pulse" />
        </div>
      </div>
    </main>
  );
}
