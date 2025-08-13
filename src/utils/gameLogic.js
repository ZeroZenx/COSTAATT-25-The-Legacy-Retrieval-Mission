// Fisher-Yates shuffle algorithm
export const shuffleArray = (array) => {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

// Generate cards for the game
export const generateCards = (numPairs, customImages = {}) => {
  const characters = [
    'pomni', 'jax', 'ragatha', 'caine', 'zooble', 'gangle', 'kinger', 'bubble'
  ]
  
  // Take only the first numPairs characters
  const selectedCharacters = characters.slice(0, numPairs)
  
  const cards = []
  
  selectedCharacters.forEach((character, index) => {
    // Create two cards for each character (a pair)
    const card1 = {
      id: `card-${index}-1`,
      character,
      imageUrl: customImages[character] || null,
      isMatched: false
    }
    
    const card2 = {
      id: `card-${index}-2`,
      character,
      imageUrl: customImages[character] || null,
      isMatched: false
    }
    
    cards.push(card1, card2)
  })
  
  return cards
}

// Check if two cards match
export const checkMatch = (card1, card2) => {
  return card1.character === card2.character
}

// Calculate game efficiency score
export const calculateEfficiency = (moves, totalPairs) => {
  return moves / totalPairs
}

// Get performance rating based on efficiency
export const getPerformanceRating = (efficiency) => {
  if (efficiency <= 1.2) return { rating: 'Perfect', emoji: '🎉', color: 'text-green-500' }
  if (efficiency <= 1.5) return { rating: 'Excellent', emoji: '🌟', color: 'text-blue-500' }
  if (efficiency <= 2.0) return { rating: 'Good', emoji: '👍', color: 'text-yellow-500' }
  return { rating: 'Nice', emoji: '🎯', color: 'text-purple-500' }
}

