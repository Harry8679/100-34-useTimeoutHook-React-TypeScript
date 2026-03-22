import { useState } from 'react';
import { useTimeout } from '../hooks';
import type { Toast } from '../types';

export const ToastDemo = () => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = (message: string, type: Toast['type']) => {
    const toast: Toast = {
      id: Date.now().toString(),
      message,
      type,
      duration: 3000,
    };
    setToasts((prev) => [...prev, toast]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
        Toast Notifications
      </h3>

      <div className="space-y-6">
        {/* Toast Triggers */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <button
            onClick={() => addToast('Succès !', 'success')}
            className="px-4 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition-colors"
          >
            ✅ Success
          </button>
          <button
            onClick={() => addToast('Erreur détectée', 'error')}
            className="px-4 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-colors"
          >
            ❌ Error
          </button>
          <button
            onClick={() => addToast('Attention !', 'warning')}
            className="px-4 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-semibold transition-colors"
          >
            ⚠️ Warning
          </button>
          <button
            onClick={() => addToast('Information', 'info')}
            className="px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors"
          >
            ℹ️ Info
          </button>
        </div>

        {/* Toast Container */}
        <div className="min-h-[200px] p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
          {toasts.length > 0 ? (
            <div className="space-y-2">
              {toasts.map((toast) => (
                <ToastItem
                  key={toast.id}
                  toast={toast}
                  onRemove={() => removeToast(toast.id)}
                />
              ))}
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-gray-400 dark:text-gray-500">
              Aucune notification
            </div>
          )}
        </div>

        <div className="p-4 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
          <p className="text-sm text-purple-700 dark:text-purple-400">
            💡 Les toasts disparaissent automatiquement après 3 secondes.
          </p>
        </div>
      </div>
    </div>
  );
};

const ToastItem = ({ toast, onRemove }: { toast: Toast; onRemove: () => void }) => {
  useTimeout(onRemove, toast.duration);

  const colors = {
    success: 'from-green-500 to-green-600',
    error: 'from-red-500 to-red-600',
    warning: 'from-orange-500 to-orange-600',
    info: 'from-blue-500 to-blue-600',
  };

  return (
    <div className={`p-4 bg-gradient-to-r ${colors[toast.type]} text-white rounded-lg shadow-lg animate-scale-in flex items-center justify-between`}>
      <span className="font-semibold">{toast.message}</span>
      <button
        onClick={onRemove}
        className="p-1 hover:bg-white/20 rounded transition-colors"
      >
        ✕
      </button>
    </div>
  );
};