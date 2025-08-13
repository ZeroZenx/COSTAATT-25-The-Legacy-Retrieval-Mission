import React, { useState } from 'react'

const ImageManager = ({ onImageUpload, customImages }) => {
  const [expanded, setExpanded] = useState(false)
  const [dragOver, setDragOver] = useState(null)

  const characters = [
    'pomni', 'jax', 'ragatha', 'caine', 'zooble', 'gangle', 'kinger', 'bubble'
  ]

  const handleFileSelect = (character, event) => {
    const file = event.target.files[0]
    if (file && file.type.startsWith('image/')) {
      onImageUpload(character, file)
    }
  }

  const handleDragOver = (e, character) => {
    e.preventDefault()
    setDragOver(character)
  }

  const handleDragLeave = () => {
    setDragOver(null)
  }

  const handleDrop = (e, character) => {
    e.preventDefault()
    setDragOver(null)
    
    const files = e.dataTransfer.files
    if (files.length > 0 && files[0].type.startsWith('image/')) {
      onImageUpload(character, files[0])
    }
  }

  const removeCustomImage = (character) => {
    onImageUpload(character, null)
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-6 mb-8">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between text-left"
      >
        <h3 className="text-xl font-bold text-gray-800 dark:text-white">
          🖼️ Custom Images
        </h3>
        <span className="text-2xl transition-transform duration-200">
          {expanded ? '−' : '+'}
        </span>
      </button>
      
      {expanded && (
        <div className="mt-6 space-y-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Upload your own images for the characters! Drag & drop or click to select.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {characters.map((character) => (
              <div
                key={character}
                className={`relative p-4 border-2 border-dashed rounded-xl transition-all ${
                  dragOver === character
                    ? 'border-circus-500 bg-circus-50 dark:bg-circus-900'
                    : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'
                }`}
                onDragOver={(e) => handleDragOver(e, character)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, character)}
              >
                <div className="text-center">
                  <div className="text-2xl mb-2">
                    {getCharacterEmoji(character)}
                  </div>
                  <div className="text-sm font-medium text-gray-700 dark:text-gray-300 capitalize mb-2">
                    {character}
                  </div>
                  
                  {customImages[character] ? (
                    <div className="relative">
                      <img
                        src={customImages[character]}
                        alt={character}
                        className="w-16 h-16 object-cover rounded-lg mx-auto mb-2"
                      />
                      <button
                        onClick={() => removeCustomImage(character)}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600 transition-colors"
                        aria-label={`Remove ${character} image`}
                      >
                        ×
                      </button>
                    </div>
                  ) : (
                    <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-lg mx-auto mb-2 flex items-center justify-center">
                      <span className="text-gray-400">?</span>
                    </div>
                  )}
                  
                  <label className="cursor-pointer">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileSelect(character, e)}
                      className="hidden"
                    />
                    <span className="text-xs text-circus-600 dark:text-circus-400 hover:text-circus-700 dark:hover:text-circus-300">
                      {customImages[character] ? 'Change' : 'Upload'}
                    </span>
                  </label>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <button
              onClick={() => {
                Object.keys(customImages).forEach(character => {
                  removeCustomImage(character)
                })
              }}
              className="text-sm text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 transition-colors"
            >
              Clear All Custom Images
            </button>
          </div>
        </div>
      )}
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

export default ImageManager

