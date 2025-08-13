const STORAGE_KEY = 'digitalCircusMemoryMatch_scores'

// Save a new score
export const saveScore = (newScore) => {
  try {
    const existingScores = getBestScores()
    const key = `${newScore.gridSize}x${newScore.gridSize}_${newScore.gameMode}`
    
    // Check if this is a better score
    let shouldSave = false
    if (!existingScores[key]) {
      shouldSave = true
    } else {
      const existing = existingScores[key]
      
      // For perfect mode, prioritize fewer mistakes, then fewer moves
      if (newScore.gameMode === 'perfect') {
        if (newScore.mistakes < existing.mistakes) {
          shouldSave = true
        } else if (newScore.mistakes === existing.mistakes && newScore.moves < existing.moves) {
          shouldSave = true
        }
      }
      // For timed mode, prioritize faster time, then fewer moves
      else if (newScore.gameMode === 'timed') {
        if (newScore.time < existing.time) {
          shouldSave = true
        } else if (newScore.time === existing.time && newScore.moves < existing.moves) {
          shouldSave = true
        }
      }
      // For chill mode, prioritize fewer moves
      else {
        if (newScore.moves < existing.moves) {
          shouldSave = true
        }
      }
    }
    
    if (shouldSave) {
      existingScores[key] = {
        ...newScore,
        savedAt: new Date().toISOString()
      }
      
      localStorage.setItem(STORAGE_KEY, JSON.stringify(existingScores))
    }
    
    return existingScores
  } catch (error) {
    console.error('Error saving score:', error)
    return getBestScores()
  }
}

// Get all best scores
export const getBestScores = () => {
  try {
    const scores = localStorage.getItem(STORAGE_KEY)
    return scores ? JSON.parse(scores) : {}
  } catch (error) {
    console.error('Error loading scores:', error)
    return {}
  }
}

// Clear all scores
export const clearAllScores = () => {
  try {
    localStorage.removeItem(STORAGE_KEY)
    return {}
  } catch (error) {
    console.error('Error clearing scores:', error)
    return getBestScores()
  }
}

// Get best score for a specific configuration
export const getBestScore = (gridSize, gameMode) => {
  const scores = getBestScores()
  const key = `${gridSize}x${gridSize}_${gameMode}`
  return scores[key] || null
}

// Format score for display
export const formatScore = (score) => {
  if (!score) return 'No score yet'
  
  let display = `${score.moves} moves`
  
  if (score.gameMode === 'perfect') {
    display += ` (${score.mistakes} mistakes)`
  }
  
  if (score.gameMode === 'timed') {
    display += ` in ${score.time}s`
  }
  
  return display
}

