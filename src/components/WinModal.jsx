import React, { useState, useEffect } from 'react'
import Confetti from 'react-confetti'

const WinModal = ({ score, onPlayAgain, onBackToMenu }) => {
  const [showConfetti, setShowConfetti] = useState(true)
  const [windowDimensions, setWindowDimensions] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  })

  useEffect(() => {
    const handleResize = () => {
      setWindowDimensions({
        width: window.innerWidth,
        height: window.innerHeight
      })
    }

    window.addEventListener('resize', handleResize)
    
    // Stop confetti after 5 seconds
    const timer = setTimeout(() => {
      setShowConfetti(false)
    }, 5000)

    return () => {
      window.removeEventListener('resize', handleResize)
      clearTimeout(timer)
    }
  }, [])

  const getPerformanceMessage = () => {
    const { moves, mistakes, time, gameMode, gridSize } = score
    const totalPairs = (gridSize * gridSize) / 2
    const efficiency = moves / totalPairs

    if (efficiency <= 1.2) return "🎉 Perfect! You're a memory master!"
    if (efficiency <= 1.5) return "🌟 Excellent! Great memory skills!"
    if (efficiency <= 2.0) return "👍 Good job! Well played!"
    return "🎯 Nice! Keep practicing to improve!"
  }

  const getScoreDetails = () => {
    const { moves, mistakes, time, gameMode, gridSize } = score
    const totalPairs = (gridSize * gridSize) / 2

    return (
      <div className="space-y-3 text-center">
        <div className="text-2xl font-bold text-gray-800 dark:text-white">
          {getPerformanceMessage()}
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gray-100 dark:bg-gray-700 rounded-xl p-4">
            <div className="text-3xl mb-1">🎯</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Moves</div>
            <div className="text-xl font-bold text-gray-800 dark:text-white">{moves}</div>
          </div>
          
          <div className="bg-gray-100 dark:bg-gray-700 rounded-xl p-4">
            <div className="text-3xl mb-1">✨</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Pairs</div>
            <div className="text-xl font-bold text-gray-800 dark:text-white">{totalPairs}</div>
          </div>
          
          {gameMode === 'perfect' && (
            <div className="bg-gray-100 dark:bg-gray-700 rounded-xl p-4">
              <div className="text-3xl mb-1">❌</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Mistakes</div>
              <div className="text-xl font-bold text-gray-800 dark:text-white">{mistakes}</div>
            </div>
          )}
          
          {gameMode === 'timed' && (
            <div className="bg-gray-100 dark:bg-gray-700 rounded-xl p-4">
              <div className="text-3xl mb-1">⏱️</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Time</div>
              <div className="text-xl font-bold text-gray-800 dark:text-white">{time}s</div>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <>
      {showConfetti && (
        <Confetti
          width={windowDimensions.width}
          height={windowDimensions.height}
          recycle={false}
          numberOfPieces={200}
          colors={['#e85dff', '#0ea5e9', '#f97316', '#ec4899', '#10b981']}
        />
      )}
      
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="text-center">
            <div className="text-6xl mb-4 animate-bounce-slow">🎉</div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-6">
              Congratulations!
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              You've completed the {score.gridSize}×{score.gridSize} {score.gameMode} mode!
            </p>
            
            {getScoreDetails()}
            
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <button
                onClick={onPlayAgain}
                className="flex-1 bg-gradient-to-r from-jax-500 to-ragatha-500 text-white py-4 px-6 rounded-2xl font-bold text-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
              >
                🎮 Play Again
              </button>
              
              <button
                onClick={onBackToMenu}
                className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-4 px-6 rounded-2xl font-bold text-xl hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                🏠 Main Menu
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default WinModal

