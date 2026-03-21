import { useState } from 'react';
import { useTimeout } from '../hooks';

export const AutoSaveDemo = () => {
  const [content, setContent] = useState('');
  const [lastSaved, setLastSaved] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  const { reset } = useTimeout(
    () => {
      if (hasUnsavedChanges) {
        // eslint-disable-next-line react-hooks/immutability
        handleSave();
      }
    },
    hasUnsavedChanges ? 2000 : null
  );

  const handleSave = () => {
    setIsSaving(true);
    
    setTimeout(() => {
      setLastSaved(new Date().toLocaleTimeString('fr-FR'));
      setHasUnsavedChanges(false);
      setIsSaving(false);
    }, 500);
  };

  const handleChange = (value: string) => {
    setContent(value);
    setHasUnsavedChanges(true);
    reset();
  };

  const timeSinceLastSave = lastSaved 
    ? `Dernière sauvegarde : ${lastSaved}`
    : 'Jamais sauvegardé';

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
        Auto-Save Editor
      </h3>

      <div className="space-y-6">
        {/* Editor */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Votre document
            </label>
            <div className="flex items-center gap-2">
              {isSaving && (
                <span className="text-sm text-blue-600 dark:text-blue-400 flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                  Sauvegarde...
                </span>
              )}
              {!isSaving && hasUnsavedChanges && (
                <span className="text-sm text-orange-600 dark:text-orange-400">
                  ● Modifications non sauvegardées
                </span>
              )}
              {!isSaving && !hasUnsavedChanges && lastSaved && (
                <span className="text-sm text-green-600 dark:text-green-400">
                  ✓ Sauvegardé
                </span>
              )}
            </div>
          </div>
          <textarea
            value={content}
            onChange={(e) => handleChange(e.target.value)}
            placeholder="Commencez à écrire... (sauvegarde automatique après 2s)"
            rows={10}
            className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-700 border-2 border-transparent focus:border-blue-500 rounded-lg text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-colors resize-none"
          />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 bg-blue-100 dark:bg-blue-900/20 rounded-lg text-center">
            <div className="text-sm text-blue-700 dark:text-blue-400 mb-1">
              Caractères
            </div>
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-300">
              {content.length}
            </div>
          </div>

          <div className="p-4 bg-purple-100 dark:bg-purple-900/20 rounded-lg text-center">
            <div className="text-sm text-purple-700 dark:text-purple-400 mb-1">
              Mots
            </div>
            <div className="text-2xl font-bold text-purple-600 dark:text-purple-300">
              {content.trim() ? content.trim().split(/\s+/).length : 0}
            </div>
          </div>

          <div className="p-4 bg-green-100 dark:bg-green-900/20 rounded-lg text-center">
            <div className="text-sm text-green-700 dark:text-green-400 mb-1">
              Lignes
            </div>
            <div className="text-2xl font-bold text-green-600 dark:text-green-300">
              {content.split('\n').length}
            </div>
          </div>
        </div>

        {/* Status */}
        <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            {timeSinceLastSave}
          </div>
        </div>

        {/* Manual Save */}
        <button
          onClick={handleSave}
          disabled={!hasUnsavedChanges || isSaving}
          className="w-full px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          💾 Sauvegarder maintenant
        </button>

        <div className="p-4 bg-green-100 dark:bg-green-900/20 rounded-lg">
          <p className="text-sm text-green-700 dark:text-green-400">
            💡 Vos modifications sont sauvegardées automatiquement 2 secondes après la dernière frappe.
          </p>
        </div>
      </div>
    </div>
  );
};