import { useState, useEffect } from 'react';
import { useTimeout } from '../hooks';

export const SessionTimeoutDemo = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [showWarning, setShowWarning] = useState(false);
  const sessionDuration = 30; // 30 seconds
  const warningTime = 10; // Show warning at 10s

  const { reset: resetSession } = useTimeout(
    () => {
      setIsLoggedIn(false);
      setShowWarning(false);
      setTimeLeft(sessionDuration);
    },
    isLoggedIn ? sessionDuration * 1000 : null
  );

  // Countdown timer
  useEffect(() => {
    if (!isLoggedIn) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        const newTime = prev - 1;
        if (newTime <= warningTime && !showWarning) {
          setShowWarning(true);
        }
        return newTime;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isLoggedIn, showWarning]);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setTimeLeft(sessionDuration);
    setShowWarning(false);
    resetSession();
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setShowWarning(false);
    setTimeLeft(sessionDuration);
  };

  const handleExtendSession = () => {
    setTimeLeft(sessionDuration);
    setShowWarning(false);
    resetSession();
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
        Session Timeout
      </h3>

      <div className="space-y-6">
        {!isLoggedIn ? (
          <>
            {/* Login Screen */}
            <div className="p-12 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl text-center">
              <div className="text-6xl mb-4">🔒</div>
              <h4 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                Session expirée
              </h4>
              <p className="text-gray-600 dark:text-gray-400">
                Connectez-vous pour continuer
              </p>
            </div>

            <button
              onClick={handleLogin}
              className="w-full px-6 py-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-lg font-bold text-lg transition-all shadow-lg"
            >
              🔐 Se connecter
            </button>
          </>
        ) : (
          <>
            {/* Active Session */}
            <div className={`p-8 rounded-xl text-center ${
              showWarning
                ? 'bg-gradient-to-br from-red-100 to-orange-100 dark:from-red-900/20 dark:to-orange-900/20'
                : 'bg-gradient-to-br from-green-100 to-blue-100 dark:from-green-900/20 dark:to-blue-900/20'
            }`}>
              <div className="text-6xl mb-4">
                {showWarning ? '⚠️' : '✅'}
              </div>
              <h4 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                {showWarning ? 'Session bientôt expirée' : 'Session active'}
              </h4>
              <div className={`text-5xl font-bold mt-4 ${
                showWarning
                  ? 'text-red-600 dark:text-red-400'
                  : 'text-green-600 dark:text-green-400'
              }`}>
                {timeLeft}s
              </div>
            </div>

            {/* Progress Bar */}
            <div className="relative h-6 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                className={`absolute h-full transition-all duration-1000 ${
                  showWarning ? 'bg-red-500' : 'bg-green-500'
                }`}
                style={{ width: `${(timeLeft / sessionDuration) * 100}%` }}
              />
            </div>

            {/* Warning Message */}
            {showWarning && (
              <div className="p-4 bg-orange-100 dark:bg-orange-900/20 rounded-lg border-2 border-orange-500 animate-pulse">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">⚠️</span>
                  <div className="flex-1">
                    <div className="font-bold text-orange-700 dark:text-orange-400">
                      Votre session va expirer !
                    </div>
                    <div className="text-sm text-orange-600 dark:text-orange-500">
                      Prolongez votre session pour rester connecté
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={handleExtendSession}
                className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition-colors"
              >
                ⏱️ Prolonger
              </button>
              <button
                onClick={handleLogout}
                className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-colors"
              >
                🚪 Déconnexion
              </button>
            </div>
          </>
        )}

        <div className="p-4 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
          <p className="text-sm text-blue-700 dark:text-blue-400">
            💡 Session de {sessionDuration}s avec avertissement à {warningTime}s.
          </p>
        </div>
      </div>
    </div>
  );
};