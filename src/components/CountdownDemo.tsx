import { useState } from 'react';
import { useTimeout } from '../hooks';

export const CountdownDemo = () => {
  const [countdown, setCountdown] = useState(10);
  const [isRunning, setIsRunning] = useState(false);
  const [initialValue, setInitialValue] = useState(10);

  const { reset, clear } = useTimeout(
    () => {
      if (countdown > 0) {
        setCountdown(countdown - 1);
        // eslint-disable-next-line react-hooks/immutability
        reset();
      } else {
        setIsRunning(false);
      }
    },
    isRunning && countdown > 0 ? 1000 : null
  );

  const handleStart = () => {
    setIsRunning(true);
    setCountdown(initialValue);
    reset();
  };

  const handlePause = () => {
    setIsRunning(false);
    clear();
  };

  const handleReset = () => {
    setIsRunning(false);
    setCountdown(initialValue);
    clear();
  };

  const progress = ((initialValue - countdown) / initialValue) * 100;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
        Compte à Rebours
      </h3>

      <div className="space-y-6">
        {/* Countdown Display */}
        <div className="p-12 bg-linear-to-br from-purple-100 to-pink-100 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl text-center">
          <div className={`text-8xl font-bold transition-colors ${
            countdown <= 3 && countdown > 0
              ? 'text-red-600 dark:text-red-400 animate-pulse'
              : countdown === 0
              ? 'text-green-600 dark:text-green-400'
              : 'text-purple-600 dark:text-purple-400'
          }`}>
            {countdown}
          </div>
          {countdown === 0 && (
            <div className="text-2xl font-bold text-green-600 dark:text-green-400 mt-4 animate-bounce">
              🎉 Terminé !
            </div>
          )}
        </div>

        {/* Progress Bar */}
        <div className="relative h-6 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div
            className={`absolute h-full transition-all duration-1000 ${
              countdown === 0
                ? 'bg-green-500'
                : countdown <= 3
                ? 'bg-red-500'
                : 'bg-purple-500'
            }`}
            style={{ width: `${progress}%` }}
          />
          <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-white">
            {Math.round(progress)}%
          </div>
        </div>

        {/* Initial Value Selector */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
            Valeur initiale : {initialValue}s
          </label>
          <input
            type="range"
            min="5"
            max="60"
            step="5"
            value={initialValue}
            onChange={(e) => setInitialValue(parseInt(e.target.value))}
            disabled={isRunning}
            className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-500 disabled:opacity-50 disabled:cursor-not-allowed"
          />
        </div>

        {/* Controls */}
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={handleStart}
            disabled={isRunning}
            className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Start
          </button>
          <button
            onClick={handlePause}
            disabled={!isRunning}
            className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Pause
          </button>
          <button
            onClick={handleReset}
            className="px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-semibold transition-colors"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};