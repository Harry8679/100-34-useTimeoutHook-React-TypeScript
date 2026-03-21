import { useState } from 'react';
import { useTimeout } from '../hooks';

export const NotificationDemo = () => {
  const [notification, setNotification] = useState<string | null>(null);
  const [duration, setDuration] = useState(3000);

  useTimeout(
    () => {
      setNotification(null);
    },
    notification ? duration : null
  );

  const showNotification = (message: string) => {
    setNotification(message);
  };

  const notifications = [
    { text: 'Opération réussie !', type: 'success', emoji: '✅' },
    { text: 'Attention : Vérifiez les données', type: 'warning', emoji: '⚠️' },
    { text: 'Erreur : Impossible de se connecter', type: 'error', emoji: '❌' },
    { text: 'Information : Mise à jour disponible', type: 'info', emoji: 'ℹ️' },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
        Système de Notifications
      </h3>

      <div className="space-y-6">
        {/* Duration Selector */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
            Durée d'affichage : {duration / 1000}s
          </label>
          <input
            type="range"
            min="1000"
            max="5000"
            step="500"
            value={duration}
            onChange={(e) => setDuration(parseInt(e.target.value))}
            className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
          />
        </div>

        {/* Notification Buttons */}
        <div className="grid grid-cols-2 gap-3">
          {notifications.map((notif, index) => (
            <button
              key={index}
              onClick={() => showNotification(`${notif.emoji} ${notif.text}`)}
              className={`px-4 py-3 rounded-lg font-semibold transition-colors ${
                notif.type === 'success'
                  ? 'bg-green-500 hover:bg-green-600 text-white'
                  : notif.type === 'warning'
                  ? 'bg-orange-500 hover:bg-orange-600 text-white'
                  : notif.type === 'error'
                  ? 'bg-red-500 hover:bg-red-600 text-white'
                  : 'bg-blue-500 hover:bg-blue-600 text-white'
              }`}
            >
              {notif.emoji} {notif.type}
            </button>
          ))}
        </div>

        {/* Notification Display */}
        {notification && (
          <div className="p-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg shadow-lg animate-fade-in">
            <div className="flex items-center justify-between">
              <span className="font-semibold">{notification}</span>
              <button
                onClick={() => setNotification(null)}
                className="p-1 hover:bg-white/20 rounded transition-colors"
              >
                ✕
              </button>
            </div>
          </div>
        )}

        {!notification && (
          <div className="p-12 text-center text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            Aucune notification
          </div>
        )}

        <div className="p-4 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
          <p className="text-sm text-blue-700 dark:text-blue-400">
            💡 Les notifications disparaissent automatiquement après {duration / 1000}s.
          </p>
        </div>
      </div>
    </div>
  );
};