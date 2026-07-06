
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages, ImagePlaceholder } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogTrigger
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ChevronLeft, Gamepad2, MapPin } from 'lucide-react';

export default function GalleryPage() {
  const [randomizedMonuments, setRandomizedMonuments] = useState<ImagePlaceholder[]>([]);

  useEffect(() => {
    const shuffled = [...PlaceHolderImages].sort(() => Math.random() - 0.5);
    setRandomizedMonuments(shuffled);
  }, []);

  return (
    <main className="min-h-screen p-6 md:p-12 space-y-12 max-w-7xl mx-auto">
      <header className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="space-y-2 text-center md:text-left">
          <Link href="/" className="inline-flex items-center text-primary hover:text-primary/80 transition-colors mb-4 group">
            <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span>Voltar ao início</span>
          </Link>
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">Galeria de Monumentos</h1>
          <p className="text-muted-foreground text-lg">Selecione um bem tombado para reconstruir sua história.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {(randomizedMonuments.length > 0 ? randomizedMonuments : PlaceHolderImages).map((monument) => (
          <MonumentCard key={monument.id} monument={monument} />
        ))}
      </div>
    </main>
  );
}

function MonumentCard({ monument }: { monument: ImagePlaceholder }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Card className="group overflow-hidden bg-card border-border hover:border-primary/50 transition-all cursor-pointer shadow-lg hover:shadow-primary/5">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={monument.imageUrl}
              alt={monument.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
            <div className="absolute top-3 left-3 px-2 py-1 bg-black/60 backdrop-blur-md rounded-md border border-white/10 flex items-center gap-1.5">
              <MapPin className="w-3 h-3 text-primary" />
              <span className="text-[10px] font-bold text-white uppercase tracking-wider">{monument.neighborhood}</span>
            </div>
          </div>
          <CardContent className="p-5 space-y-2">
            <h3 className="text-xl font-headline font-bold text-primary group-hover:text-primary/90 transition-colors">
              {monument.name}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {monument.description}
            </p>
          </CardContent>
        </Card>
      </DialogTrigger>
      
      <DialogContent className="sm:max-w-[500px] border-primary/20 bg-card/95 backdrop-blur-xl">
        <DialogHeader className="space-y-4">
          <div className="relative aspect-video rounded-lg overflow-hidden border border-border">
            <Image
              src={monument.imageUrl}
              alt={monument.name}
              fill
              className="object-cover"
            />
          </div>
          <div>
            <div className="flex items-center gap-2 text-primary mb-1">
              <MapPin className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-widest">{monument.neighborhood}</span>
            </div>
            <DialogTitle className="text-2xl font-headline text-primary">{monument.name}</DialogTitle>
            <DialogDescription className="text-muted-foreground mt-2 leading-relaxed">
              {monument.description}
            </DialogDescription>
            <div className="mt-4 p-3 bg-muted/30 rounded-lg border border-border">
              <p className="text-xs text-muted-foreground font-bold uppercase mb-1">Localização</p>
              <p className="text-sm text-foreground/80">{monument.address}</p>
            </div>
          </div>
        </DialogHeader>
        
        <div className="grid grid-cols-1 gap-4 pt-6">
          <h4 className="text-sm font-bold uppercase tracking-wider text-primary text-center">Escolha a Dificuldade</h4>
          <div className="flex flex-col gap-3">
            <Link href={`/puzzle/${monument.id}?grid=4`}>
              <Button className="w-full h-14 text-lg font-bold bg-muted hover:bg-primary hover:text-primary-foreground border-border flex justify-between px-6 transition-all group text-primary">
                <span>Fácil (4x4)</span>
                <Gamepad2 className="w-5 h-5 opacity-50 group-hover:opacity-100" />
              </Button>
            </Link>
            <Link href={`/puzzle/${monument.id}?grid=5`}>
              <Button className="w-full h-14 text-lg font-bold bg-muted hover:bg-primary hover:text-primary-foreground border-border flex justify-between px-6 transition-all group text-primary">
                <span>Médio (5x5)</span>
                <Gamepad2 className="w-5 h-5 opacity-50 group-hover:opacity-100" />
              </Button>
            </Link>
            <Link href={`/puzzle/${monument.id}?grid=6`}>
              <Button className="w-full h-14 text-lg font-bold bg-muted hover:bg-primary hover:text-primary-foreground border-border flex justify-between px-6 transition-all group text-primary">
                <span>Difícil (6x6)</span>
                <Gamepad2 className="w-5 h-5 opacity-50 group-hover:opacity-100" />
              </Button>
            </Link>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
