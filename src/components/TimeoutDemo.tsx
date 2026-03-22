import { BasicTimeoutDemo } from './BasicTimeoutDemo';
import { NotificationDemo } from './NotificationDemo';
import { CountdownDemo } from './CountdownDemo';
import { AutoSaveDemo } from './AutoSaveDemo';
import { SessionTimeoutDemo } from './SessionTimeoutDemo';
import { ToastDemo } from './ToastDemo';

export const TimeoutDemo = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 dark:text-white mb-4">
            ⏰ useTimeout Hook
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg mb-2">
            Projet 34/100 • Timeout Management
          </p>
          <p className="text-gray-500 dark:text-gray-500 text-sm">
            Gestion des délais et timers avec nettoyage automatique
          </p>
        </div>

        {/* Demos */}
        <div className="space-y-8">
          {/* Row 1 */}
          <div className="grid lg:grid-cols-2 gap-8">
            <BasicTimeoutDemo />
            <NotificationDemo />
          </div>

          {/* Row 2 */}
          <div className="grid lg:grid-cols-2 gap-8">
            <CountdownDemo />
            <AutoSaveDemo />
          </div>

          {/* Row 3 */}
          <div className="grid lg:grid-cols-2 gap-8">
            <SessionTimeoutDemo />
            <ToastDemo />
          </div>

          {/* Features */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              ✨ Fonctionnalités
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Automatique</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Nettoyage auto des timers
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Reset/Clear</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Contrôle complet
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Dynamic Delay</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Délais dynamiques
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Pause/Resume</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Contrôle d'état
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Notifications</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Système de toasts
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Auto-Save</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Sauvegarde automatique
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Session</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Gestion de session
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Type-Safe</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    100% TypeScript
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Code Examples */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              💻 Exemples d'utilisation
            </h2>

            <div className="space-y-6">
              {/* Basic Usage */}
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-3">Utilisation basique :</h3>
                <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
{`import { useTimeout } from './hooks';

const { reset, clear } = useTimeout(
  () => {
    console.log('Timeout déclenché après 3 secondes !');
  },
  3000
);

// Le timeout s'exécute automatiquement
// Il se nettoie automatiquement au démontage du composant`}
                </pre>
              </div>

              {/* Conditional Timeout */}
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-3">Timeout conditionnel :</h3>
                <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
{`const [isActive, setIsActive] = useState(false);

const { reset, clear } = useTimeout(
  () => {
    console.log('Déclenché !');
    setIsActive(false);
  },
  isActive ? 5000 : null  // null désactive le timeout
);

// Démarrer le timeout
const start = () => {
  setIsActive(true);
  reset();
};

// Annuler le timeout
const cancel = () => {
  setIsActive(false);
  clear();
};`}
                </pre>
              </div>

              {/* Notification System */}
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-3">Système de notifications :</h3>
                <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
{`const [notification, setNotification] = useState<string | null>(null);

useTimeout(
  () => {
    setNotification(null);  // Auto-hide après 3s
  },
  notification ? 3000 : null
);

const showNotification = (message: string) => {
  setNotification(message);
};

return (
  <div>
    <button onClick={() => showNotification('Succès !')}>
      Afficher notification
    </button>
    {notification && <div className="toast">{notification}</div>}
  </div>
);`}
                </pre>
              </div>

              {/* Auto-Save */}
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-3">Auto-save :</h3>
                <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
{`const [content, setContent] = useState('');
const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

const { reset } = useTimeout(
  () => {
    if (hasUnsavedChanges) {
      saveToServer(content);
      setHasUnsavedChanges(false);
    }
  },
  hasUnsavedChanges ? 2000 : null
);

const handleChange = (value: string) => {
  setContent(value);
  setHasUnsavedChanges(true);
  reset();  // Réinitialise le timer à chaque frappe
};`}
                </pre>
              </div>

              {/* Session Timeout */}
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-3">Session timeout :</h3>
                <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
{`const [isLoggedIn, setIsLoggedIn] = useState(true);

const { reset: resetSession } = useTimeout(
  () => {
    setIsLoggedIn(false);
    alert('Session expirée !');
  },
  isLoggedIn ? 30000 : null  // 30 secondes
);

// Prolonger la session sur activité
const extendSession = () => {
  resetSession();
};

// Surveiller l'activité utilisateur
useEffect(() => {
  if (!isLoggedIn) return;
  
  const handleActivity = () => extendSession();
  
  window.addEventListener('mousemove', handleActivity);
  window.addEventListener('keydown', handleActivity);
  
  return () => {
    window.removeEventListener('mousemove', handleActivity);
    window.removeEventListener('keydown', handleActivity);
  };
}, [isLoggedIn]);`}
                </pre>
              </div>

              {/* Countdown */}
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-3">Compte à rebours :</h3>
                <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
{`const [countdown, setCountdown] = useState(10);
const [isRunning, setIsRunning] = useState(false);

const { reset, clear } = useTimeout(
  () => {
    if (countdown > 0) {
      setCountdown(countdown - 1);
      reset();  // Relancer pour la prochaine seconde
    } else {
      setIsRunning(false);
    }
  },
  isRunning && countdown > 0 ? 1000 : null
);

const start = () => {
  setIsRunning(true);
  setCountdown(10);
  reset();
};

const pause = () => {
  setIsRunning(false);
  clear();
};`}
                </pre>
              </div>
            </div>
          </div>

          {/* Use Cases */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg p-8 text-white">
            <h2 className="text-2xl font-bold mb-6">🎯 Cas d'usage courants</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-bold mb-2 flex items-center gap-2">
                  <span>🔔</span> Notifications
                </h3>
                <ul className="text-white/90 text-sm space-y-1">
                  <li>• Toasts auto-dismiss</li>
                  <li>• Alertes temporaires</li>
                  <li>• Messages flash</li>
                  <li>• Feedback utilisateur</li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold mb-2 flex items-center gap-2">
                  <span>💾</span> Auto-Save
                </h3>
                <ul className="text-white/90 text-sm space-y-1">
                  <li>• Éditeurs de texte</li>
                  <li>• Formulaires complexes</li>
                  <li>• Brouillons automatiques</li>
                  <li>• Synchronisation différée</li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold mb-2 flex items-center gap-2">
                  <span>🔐</span> Sessions
                </h3>
                <ul className="text-white/90 text-sm space-y-1">
                  <li>• Session timeout</li>
                  <li>• Avertissements d'expiration</li>
                  <li>• Keep-alive automatique</li>
                  <li>• Déconnexion automatique</li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold mb-2 flex items-center gap-2">
                  <span>⏱️</span> Timers
                </h3>
                <ul className="text-white/90 text-sm space-y-1">
                  <li>• Compte à rebours</li>
                  <li>• Délais d'action</li>
                  <li>• Polling différé</li>
                  <li>• Animations séquencées</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};