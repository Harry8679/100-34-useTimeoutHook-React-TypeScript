import { useState } from 'react';
import { useTimeout } from '../hooks';

export const BasicTimeoutDemo = () => {
  const [message, setMessage] = useState('En attente...');
  const [delay, setDelay] = useState(3000);
  const [isActive, setIsActive] = useState(false);

  const { reset, clear } = useTimeout(
    () => {
      setMessage('✅ Timeout déclenché !');
      setIsActive(false);
    },
    isActive ? delay : null
  );

  const handleStart = () => {
    setMessage('⏳ Timer en cours...');
    setIsActive(true);
    reset();
  };

  const handleReset = () => {
    setMessage('🔄 Timer réinitialisé');
    reset();
  };

  const handleClear = () => {
    setMessage('❌ Timer annulé');
    setIsActive(false);
    clear();
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
        Timeout Basique
      </h3>

      <div className="space-y-6">
        {/* Message Display */}
        <div className="p-8 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl text-center">
          <div className="text-4xl font-bold text-gray-800 dark:text-white">
            {message}
          </div>
        </div>

        {/* Delay Selector */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
            Délai : {delay / 1000}s
          </label>
          <input
            type="range"
            min="1000"
            max="10000"
            step="1000"
            value={delay}
            onChange={(e) => setDelay(parseInt(e.target.value))}
            disabled={isActive}
            className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          />
          <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
            <span>1s</span>
            <span>5s</span>
            <span>10s</span>
          </div>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={handleStart}
            disabled={isActive}
            className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Start
          </button>
          <button
            onClick={handleReset}
            disabled={!isActive}
            className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Reset
          </button>
          <button
            onClick={handleClear}
            disabled={!isActive}
            className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Clear
          </button>
        </div>

        {/* Status */}
        <div className={`p-4 rounded-lg ${
          isActive
            ? 'bg-orange-100 dark:bg-orange-900/20'
            : 'bg-gray-100 dark:bg-gray-700/20'
        }`}>
          <div className="flex items-center justify-between">
            <span className={`font-semibold ${
              isActive
                ? 'text-orange-700 dark:text-orange-400'
                : 'text-gray-700 dark:text-gray-400'
            }`}>
              État :
            </span>
            <span className={`px-4 py-2 rounded-full font-bold ${
              isActive
                ? 'bg-orange-500 text-white animate-pulse'
                : 'bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
            }`}>
              {isActive ? 'Actif' : 'Inactif'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};