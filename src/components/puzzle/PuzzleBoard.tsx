"use client";

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Trophy, RefreshCw, ChevronLeft, Share2, GripVertical, Eye, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import Image from 'next/image';

interface Piece {
  id: number;
  originalPos: number;
}

interface PuzzleBoardProps {
  image: string;
  landmarkName: string;
  description: string;
  address?: string;
  neighborhood?: string;
  gridSize?: number;
  onComplete?: (moves: number) => void;
}

export function PuzzleBoard({ image, landmarkName, description, address, neighborhood, gridSize = 4, onComplete }: PuzzleBoardProps) {
  const [pieces, setPieces] = useState<Piece[]>([]);
  const [moves, setMoves] = useState(0);
  const [isSolved, setIsSolved] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [aspectRatio, setAspectRatio] = useState<number>(1.33); // Default 4:3
  const [imageLoaded, setImageLoaded] = useState(false);
  const { toast } = useToast();

  const SIZE = gridSize;

  const initializePuzzle = useCallback(() => {
    const totalPieces = SIZE * SIZE;
    const initialPieces: Piece[] = Array.from({ length: totalPieces }, (_, i) => ({
      id: i,
      originalPos: i,
    }));

    let shuffled;
    do {
      shuffled = [...initialPieces].sort(() => Math.random() - 0.5);
    } while (shuffled.every((p, i) => p.id === i));

    setPieces(shuffled);
    setMoves(0);
    setIsSolved(false);
    setStartTime(Date.now());
    setElapsedTime(0);
    setShowHint(false);
    setSelectedIndex(null);
  }, [SIZE]);

  useEffect(() => {
    initializePuzzle();
  }, [initializePuzzle]);

  useEffect(() => {
    if (!isSolved && startTime) {
      const interval = setInterval(() => {
        setElapsedTime(Math.floor((Date.now() - startTime) / 1000));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isSolved, startTime]);

  const swapPieces = (idx1: number, idx2: number) => {
    if (idx1 === idx2) return;
    const newPieces = [...pieces];
    const temp = newPieces[idx1];
    newPieces[idx1] = newPieces[idx2];
    newPieces[idx2] = temp;

    const newMoves = moves + 1;
    setPieces(newPieces);
    setMoves(newMoves);

    const won = newPieces.every((p, i) => p.id === i);
    if (won) {
      setIsSolved(true);
      if (onComplete) onComplete(newMoves);
    }
  };

  const handlePieceClick = (index: number) => {
    if (isSolved) return;
    if (selectedIndex === null) {
      setSelectedIndex(index);
    } else if (selectedIndex === index) {
      setSelectedIndex(null);
    } else {
      swapPieces(selectedIndex, index);
      setSelectedIndex(null);
    }
  };

  const handleDragStart = (e: React.DragEvent, index: number) => {
    if (isSolved) return;
    setDraggedIndex(index);
    e.dataTransfer.setData("text/plain", index.toString());
  };

  const handleDrop = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    if (isSolved || draggedIndex === null || draggedIndex === targetIndex) {
      setDraggedIndex(null);
      return;
    }
    swapPieces(draggedIndex, targetIndex);
    setDraggedIndex(null);
  };

  const handleShare = () => {
    const text = `Concluí o desafio do ${landmarkName} em ${moves} movimentos no Mosaico Carioca! Reconstrua a história você também.`;
    navigator.clipboard.writeText(text).then(() => {
      toast({ title: "Copiado!", description: "Conquista enviada para a área de transferência." });
    });
  };

  const handleImageLoad = (e: any) => {
    const { naturalWidth, naturalHeight } = e.target;
    if (naturalWidth && naturalHeight) {
      setAspectRatio(naturalWidth / naturalHeight);
      setImageLoaded(true);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 items-start w-full max-w-6xl mx-auto py-4">
      {showHint && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 animate-in fade-in duration-200 pointer-events-none">
          <div className="relative w-full max-w-4xl rounded-2xl overflow-hidden border-4 border-primary shadow-2xl" style={{ aspectRatio: `${aspectRatio}` }}>
            <Image src={image} alt="Guia" fill priority className="object-fill" />
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-6 py-2 bg-black/70 rounded-full text-white text-xs font-bold uppercase tracking-widest border border-white/20">Guia Ativado</div>
          </div>
        </div>
      )}

      <div className="flex-1 w-full space-y-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link href="/gallery" className="w-full sm:w-auto">
            <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 w-full sm:w-auto justify-start">
              <ChevronLeft className="w-4 h-4 mr-1" /> Voltar à Galeria
            </Button>
          </Link>
          <div className="flex gap-4">
            <div className="px-4 py-2 bg-card rounded-full border border-primary/20 flex items-center gap-2">
              <GripVertical className="w-4 h-4 text-primary" />
              <span className="text-sm font-bold">{moves} Movimentos</span>
            </div>
            <div className="px-4 py-2 bg-card rounded-full border border-primary/20 flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-accent" />
              <span className="text-sm font-bold">{elapsedTime}s</span>
            </div>
          </div>
        </div>

        <div className={cn("relative w-full mx-auto overflow-hidden rounded-xl border-4 transition-all duration-500 bg-black/40 shadow-2xl", isSolved ? "border-primary" : "border-primary/20")} style={{ aspectRatio: `${aspectRatio}` }}>
          <div className="hidden">
            <Image src={image} alt="Loader" width={100} height={100} onLoad={handleImageLoad} priority />
          </div>

          <div className={cn("grid h-full w-full transition-all duration-500", isSolved ? "gap-0" : "gap-px")} style={{ gridTemplateColumns: `repeat(${SIZE}, 1fr)`, gridTemplateRows: `repeat(${SIZE}, 1fr)` }}>
            {pieces.map((piece, index) => (
              <div
                key={piece.id}
                draggable={!isSolved}
                onClick={() => handlePieceClick(index)}
                onDragStart={(e) => handleDragStart(e, index)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => handleDrop(e, index)}
                className={cn("relative h-full w-full overflow-hidden transition-all duration-200", selectedIndex === index && "ring-4 ring-primary ring-inset z-20", isSolved ? "cursor-default" : "cursor-pointer md:cursor-grab active:cursor-grabbing hover:brightness-110", !imageLoaded && "opacity-0")}
              >
                <div className="absolute" style={{ width: `${SIZE * 100}%`, height: `${SIZE * 100}%`, left: `${-(piece.id % SIZE) * 100}%`, top: `${-Math.floor(piece.id / SIZE) * 100}%` }}>
                  <Image src={image} alt="Peça" fill className="object-fill pointer-events-none" priority={index < 4} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full lg:w-[400px] space-y-6">
        <Card className="p-6 bg-card border-border shadow-xl">
          {isSolved && (
            <div className="mb-6 p-6 rounded-xl border-2 border-primary bg-primary/5 text-center animate-in zoom-in duration-500">
              <Trophy className="w-12 h-12 text-primary mx-auto mb-3 animate-bounce" />
              <h2 className="font-headline text-2xl font-bold mb-2 text-primary">Parabéns!</h2>
              <p className="text-sm text-muted-foreground mb-4">Patrimônio reconstruído em {moves} movimentos.</p>
              <div className="flex flex-col gap-3">
                <Button onClick={initializePuzzle} className="w-full bg-primary text-primary-foreground font-bold rounded-full">Jogar Novamente</Button>
                <Button onClick={handleShare} variant="outline" size="sm" className="rounded-full gap-2 border-primary/50 text-primary hover:bg-primary/10">
                  <Share2 className="w-3 h-3" /> Compartilhar
                </Button>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between mb-4">
            <h2 className="font-headline text-2xl text-primary m-0">{landmarkName}</h2>
            {!isSolved && (
              <Button 
                variant="outline" 
                size="sm" 
                className={cn("h-10 gap-2 font-bold rounded-full border-primary/50 text-primary hover:bg-primary/10", showHint && "bg-primary text-primary-foreground")}
                onMouseDown={() => setShowHint(true)}
                onMouseUp={() => setShowHint(false)}
                onMouseLeave={() => setShowHint(false)}
                onTouchStart={() => setShowHint(true)}
                onTouchEnd={() => setShowHint(false)}
              >
                <Eye className="w-4 h-4" /> Ver Guia
              </Button>
            )}
          </div>
          
          <div className="flex flex-col gap-1 mb-6">
            <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-widest">
              <MapPin className="w-3 h-3" />
              <span>{neighborhood} • Rio de Janeiro</span>
            </div>
            {address && (
              <span className="text-xs text-muted-foreground ml-5">{address}</span>
            )}
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest border-b border-border pb-1">Contexto Histórico</h3>
            <p className="text-sm leading-relaxed text-foreground/80 bg-muted/20 p-4 rounded-lg italic">{description}</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
