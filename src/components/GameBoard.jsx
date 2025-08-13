import React from 'react'
import Card from './Card'

const GameBoard = ({ cards, gridSize, flippedCards, onCardClick }) => {
  const gridCols = {
    2: 'grid-cols-2',
    4: 'grid-cols-4',
    6: 'grid-cols-6'
  }

  const cardSizes = {
    2: 'w-32 h-32 md:w-40 md:h-40',
    4: 'w-20 h-20 md:w-28 md:h-28 lg:w-32 lg:h-32',
    6: 'w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24'
  }

  return (
    <div className="flex justify-center">
      <div className={`grid ${gridCols[gridSize]} gap-2 md:gap-3 lg:gap-4 max-w-4xl mx-auto`}>
        {cards.map((card) => (
          <Card
            key={card.id}
            card={card}
            isFlipped={flippedCards.includes(card.id)}
            onClick={() => onCardClick(card.id)}
            size={cardSizes[gridSize]}
          />
        ))}
      </div>
    </div>
  )
}

export default GameBoard

