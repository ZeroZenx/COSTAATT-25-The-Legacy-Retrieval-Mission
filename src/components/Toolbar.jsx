import React from 'react'

const Toolbar = ({ gameMode, moves, mistakes, timeLeft, onNewGame, onDarkModeToggle, darkMode }) => {
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Game Stats */}
        <div className="flex flex-wrap items-center gap-4 md:gap-6">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🎯</span>
            <div className="text-center">
              <div className="text-sm text-gray-600 dark:text-gray-400">Moves</div>
              <div className="text-xl font-bold text-gray-800 dark:text-white">{moves}</div>
            </div>
          </div>

          {gameMode === 'perfect' && (
            <div className="flex items-center gap-2">
              <span className="text-2xl">❌</span>
              <div className="text-center">
                <div className="text-sm text-gray-600 dark:text-gray-400">Mistakes</div>
                <div className="text-xl font-bold text-gray-800 dark:text-white">{mistakes}</div>
              </div>
            </div>
          )}

          {gameMode === 'timed' && (
            <div className="flex items-center gap-2">
              <span className="text-2xl">⏰</span>
              <div className="text-center">
                <div className="text-sm text-gray-600 dark:text-gray-400">Time Left</div>
                <div className={`text-xl font-bold ${
                  timeLeft <= 10 ? 'text-red-500 animate-pulse' : 'text-gray-800 dark:text-white'
                }`}>
                  {formatTime(timeLeft)}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={onDarkModeToggle}
            className="p-3 rounded-2xl bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            aria-label={`Switch to ${darkMode ? 'light' : 'dark'} mode`}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
          
          <button
            onClick={onNewGame}
            className="px-6 py-3 bg-gradient-to-r from-circus-500 to-pomni-500 text-white rounded-2xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            🏠 Menu
          </button>
        </div>
      </div>

      {/* Game Mode Badge */}
      <div className="mt-4 text-center">
        <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${
          gameMode === 'chill' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
          gameMode === 'timed' ? 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200' :
          'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
        }`}>
          {gameMode === 'chill' && '😌 Chill Mode'}
          {gameMode === 'timed' && '⏱️ Timed Mode'}
          {gameMode === 'perfect' && '✨ Perfect Mode'}
        </span>
      </div>
    </div>
  )
}

export default Toolbar

