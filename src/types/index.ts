// Types pour timeout - AUCUN ANY

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  duration: number;
}

export interface AutoSaveState {
  content: string;
  lastSaved: Date | null;
  isSaving: boolean;
}