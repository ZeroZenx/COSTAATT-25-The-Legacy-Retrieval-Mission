import React, { useState, useEffect } from 'react'
import GameBoard from './components/GameBoard'
import Toolbar from './components/Toolbar'
import WinModal from './components/WinModal'
import ImageManager from './components/ImageManager'
import { generateCards, shuffleArray } from './utils/gameLogic'
import { saveScore, getBestScores } from './utils/scoreManager'

function App() {
  const [gameState, setGameState] = useState('menu') // menu, playing, won
  const [gridSize, setGridSize] = useState(4)
  const [gameMode, setGameMode] = useState('chill') // chill, timed, perfect
  const [cards, setCards] = useState([])
  const [flippedCards, setFlippedCards] = useState([])
  const [matchedPairs, setMatchedPairs] = useState(0)
  const [moves, setMoves] = useState(0)
  const [mistakes, setMistakes] = useState(0)
  const [timeLeft, setTimeLeft] = useState(90)
  const [isTimerRunning, setIsTimerRunning] = useState(false)
  const [bestScores, setBestScores] = useState({})
  const [darkMode, setDarkMode] = useState(false)
  const [customImages, setCustomImages] = useState({})

  useEffect(() => {
    // Load best scores and theme preference from localStorage
    const savedScores = getBestScores()
    setBestScores(savedScores)
    
    const savedTheme = localStorage.getItem('darkMode')
    if (savedTheme !== null) {
      setDarkMode(JSON.parse(savedTheme))
    }
  }, [])

  useEffect(() => {
    // Apply dark mode to document
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('darkMode', JSON.stringify(darkMode))
  }, [darkMode])

  useEffect(() => {
    // Timer logic for timed mode
    let interval = null
    if (isTimerRunning && timeLeft > 0 && gameMode === 'timed') {
      interval = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setIsTimerRunning(false)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    } else if (timeLeft === 0 && gameMode === 'timed') {
      // Game over - time ran out
      setGameState('menu')
    }
    
    return () => clearInterval(interval)
  }, [isTimerRunning, timeLeft, gameMode])

  const startNewGame = () => {
    const totalPairs = (gridSize * gridSize) / 2
    const newCards = generateCards(totalPairs, customImages)
    const shuffledCards = shuffleArray(newCards)
    
    setCards(shuffledCards)
    setFlippedCards([])
    setMatchedPairs(0)
    setMoves(0)
    setMistakes(0)
    setTimeLeft(90)
    setIsTimerRunning(false)
    setGameState('playing')
    
    if (gameMode === 'timed') {
      setIsTimerRunning(true)
    }
  }

  const handleCardClick = (cardId) => {
    if (gameState !== 'playing') return
    
    const card = cards.find(c => c.id === cardId)
    if (!card || card.isMatched || flippedCards.includes(cardId)) return
    
    if (flippedCards.length >= 2) return // Prevent more than 2 cards from being flipped
    
    const newFlippedCards = [...flippedCards, cardId]
    setFlippedCards(newFlippedCards)
    
    if (newFlippedCards.length === 2) {
      setMoves(prev => prev + 1)
      
      const [firstId, secondId] = newFlippedCards
      const firstCard = cards.find(c => c.id === firstId)
      const secondCard = cards.find(c => c.id === secondId)
      
      if (firstCard.character === secondCard.character) {
        // Match found!
        setMatchedPairs(prev => prev + 1)
        setCards(prev => prev.map(c => 
          c.id === firstId || c.id === secondId 
            ? { ...c, isMatched: true }
            : c
        ))
        setFlippedCards([])
        
        // Check if game is won
        const totalPairs = (gridSize * gridSize) / 2
        if (matchedPairs + 1 >= totalPairs) {
          handleGameWin()
        }
      } else {
        // No match
        if (gameMode === 'perfect') {
          setMistakes(prev => prev + 1)
        }
        
        // Flip cards back after delay
        setTimeout(() => {
          setFlippedCards([])
        }, 1000)
      }
    }
  }

  const handleGameWin = () => {
    setIsTimerRunning(false)
    setGameState('won')
    
    // Save score
    const score = {
      gridSize,
      gameMode,
      moves,
      mistakes,
      time: gameMode === 'timed' ? 90 - timeLeft : 0,
      timestamp: Date.now()
    }
    
    const newBestScores = saveScore(score)
    setBestScores(newBestScores)
  }

  const handleImageUpload = (character, imageFile) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      setCustomImages(prev => ({
        ...prev,
        [character]: e.target.result
      }))
    }
    reader.readAsDataURL(imageFile)
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode ? 'dark' : ''
    }`}>
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-circus-500 to-pomni-500 text-shadow-lg mb-4">
            🎪 Digital Circus Memory Match 🎪
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300">
            Match the characters from The Amazing Digital Circus!
          </p>
        </header>

        {gameState === 'menu' && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-center mb-6 text-gray-800 dark:text-white">
                Game Settings
              </h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Grid Size
                  </label>
                  <div className="flex gap-3">
                    {[2, 4, 6].map(size => (
                      <button
                        key={size}
                        onClick={() => setGridSize(size)}
                        className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all ${
                          gridSize === size
                            ? 'bg-circus-500 text-white shadow-lg scale-105'
                            : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                        }`}
                      >
                        {size}×{size}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Game Mode
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {[
                      { id: 'chill', name: 'Chill', desc: 'No timer, relax!' },
                      { id: 'timed', name: 'Timed', desc: '90 seconds!' },
                      { id: 'perfect', name: 'Perfect', desc: 'Track mistakes!' }
                    ].map(mode => (
                      <button
                        key={mode.id}
                        onClick={() => setGameMode(mode.id)}
                        className={`p-4 rounded-xl text-left transition-all ${
                          gameMode === mode.id
                            ? 'bg-circus-500 text-white shadow-lg scale-105'
                            : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                        }`}
                      >
                        <div className="font-semibold">{mode.name}</div>
                        <div className="text-sm opacity-90">{mode.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={startNewGame}
                  className="w-full bg-gradient-to-r from-jax-500 to-ragatha-500 text-white py-4 px-6 rounded-2xl font-bold text-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                >
                  🎮 Start Game!
                </button>
              </div>
            </div>

            <ImageManager onImageUpload={handleImageUpload} customImages={customImages} />
            
            {Object.keys(bestScores).length > 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8">
                <h3 className="text-xl font-bold text-center mb-4 text-gray-800 dark:text-white">
                  🏆 Best Scores
                </h3>
                <div className="space-y-2">
                  {Object.entries(bestScores).map(([key, score]) => (
                    <div key={key} className="flex justify-between items-center p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                      <span className="text-gray-700 dark:text-gray-300">
                        {score.gridSize}×{score.gridSize} {score.gameMode}
                      </span>
                      <span className="font-semibold text-gray-800 dark:text-white">
                        {score.moves} moves
                        {score.gameMode === 'perfect' && ` (${score.mistakes} mistakes)`}
                        {score.gameMode === 'timed' && ` (${score.time}s)`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {gameState === 'playing' && (
          <div className="space-y-6">
            <Toolbar
              gameMode={gameMode}
              moves={moves}
              mistakes={mistakes}
              timeLeft={timeLeft}
              onNewGame={() => setGameState('menu')}
              onDarkModeToggle={() => setDarkMode(!darkMode)}
              darkMode={darkMode}
            />
            
            <GameBoard
              cards={cards}
              gridSize={gridSize}
              flippedCards={flippedCards}
              onCardClick={handleCardClick}
            />
          </div>
        )}

        {gameState === 'won' && (
          <WinModal
            score={{ moves, mistakes, time: gameMode === 'timed' ? 90 - timeLeft : 0, gameMode, gridSize }}
            onPlayAgain={startNewGame}
            onBackToMenu={() => setGameState('menu')}
          />
        )}
      </div>
    </div>
  )
}

export default App

