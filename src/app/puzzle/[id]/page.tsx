import { PlaceHolderImages } from '@/lib/placeholder-images';
import { PuzzleBoard } from '@/components/puzzle/PuzzleBoard';
import { notFound } from 'next/navigation';

interface PageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ grid?: string }>;
}

export default async function PuzzlePage({ params, searchParams }: PageProps) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;
  
  const id = resolvedParams.id;
  const grid = resolvedSearchParams.grid;

  const monument = PlaceHolderImages.find((p) => p.id === id);
  if (!monument) return notFound();

  const parsedGrid = parseInt(grid || '4');
  const gridSize = isNaN(parsedGrid) ? 4 : Math.min(Math.max(parsedGrid, 3), 8);

  return (
    <main className="min-h-screen p-4 md:p-8 flex flex-col items-center">
      <PuzzleBoard 
        image={monument.imageUrl}
        landmarkName={monument.name}
        description={monument.description}
        address={monument.address}
        neighborhood={monument.neighborhood}
        gridSize={gridSize}
      />
    </main>
  );
}
