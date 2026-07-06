
'use client';

import { useEffect } from 'react';
import { errorEmitter } from '@/firebase/error-emitter';
import { useToast } from '@/hooks/use-toast';

export function FirebaseErrorListener() {
  const { toast } = useToast();

  useEffect(() => {
    const unsubscribe = errorEmitter.on('permission-error', (error) => {
      toast({
        variant: "destructive",
        title: "Erro de Permissão (Firebase)",
        description: `Operação de ${error.operation} negada em: ${error.path}. Verifique as Security Rules no console.`,
      });
    });

    return () => unsubscribe();
  }, [toast]);

  return null;
}
