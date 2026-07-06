'use client';

import { FirestorePermissionError } from './errors';

type Listener = (error: FirestorePermissionError) => void;

class FirebaseErrorEmitter {
  private listeners: { [key: string]: Listener[] } = {};

  emit(event: 'permission-error', error: FirestorePermissionError): boolean {
    if (this.listeners[event]) {
      this.listeners[event].forEach(listener => listener(error));
      return true;
    }
    return false;
  }

  on(event: 'permission-error', listener: Listener): () => void {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(listener);
    
    return () => {
      this.listeners[event] = this.listeners[event].filter(l => l !== listener);
    };
  }
}

export const errorEmitter = new FirebaseErrorEmitter();
