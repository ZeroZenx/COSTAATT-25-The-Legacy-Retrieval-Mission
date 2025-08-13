import React from 'react'

const Card = ({ card, isFlipped, onClick, size }) => {
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onClick()
    }
  }

  return (
    <div
      className={`game-card card-flip ${size} ${
        isFlipped ? 'card-flipped' : ''
      } ${card.isMatched ? 'matched' : ''} ${
        isFlipped ? 'flipped' : ''
      }`}
      onClick={onClick}
      onKeyDown={handleKeyPress}
      tabIndex={0}
      role="button"
      aria-label={`${card.isMatched ? 'Matched' : isFlipped ? 'Flipped' : 'Hidden'} card with ${card.character}`}
      aria-pressed={isFlipped}
    >
      <div className="card-inner w-full h-full">
        {/* Card Back (Hidden) */}
        <div className="card-back bg-gradient-to-br from-circus-400 to-pomni-500 rounded-2xl border-4 border-white dark:border-gray-700 shadow-lg flex items-center justify-center">
          <div className="text-white text-4xl md:text-6xl animate-pulse-slow">
            🎪
          </div>
        </div>
        
        {/* Card Front (Character) */}
        <div className="card-front bg-white dark:bg-gray-800 rounded-2xl border-4 border-white dark:border-gray-700 shadow-lg overflow-hidden">
          {card.imageUrl ? (
            <img
              src={card.imageUrl}
              alt={card.character}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-jax-100 to-ragatha-100 dark:from-jax-800 dark:to-ragatha-800">
              <div className="text-center p-2">
                <div className="text-2xl md:text-4xl mb-1">
                  {getCharacterEmoji(card.character)}
                </div>
                <div className="text-xs md:text-sm font-bold text-gray-700 dark:text-gray-300 capitalize">
                  {card.character}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

const getCharacterEmoji = (character) => {
  const emojis = {
    pomni: '🎭',
    jax: '🐰',
    ragatha: '🪆',
    caine: '🎪',
    zooble: '🧩',
    gangle: '🎭',
    kinger: '👑',
    bubble: '🫧'
  }
  return emojis[character] || '🎪'
}

export default Card

