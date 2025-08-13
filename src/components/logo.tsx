import React from 'react'

interface LogoProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

export function Logo({ className = '', size = 'md' }: LogoProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16'
  }

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      {/* Logo Icon */}
      <div className={`${sizeClasses[size]} bg-blue-600 rounded-lg flex items-center justify-center relative`}>
        {/* Graduation cap shape */}
        <div className="w-full h-full relative">
          {/* Cap base */}
          <div className="absolute top-0 left-0 right-0 h-1/2 bg-blue-600 rounded-t-lg"></div>
          
          {/* Plant motif */}
          <div className="absolute top-1 left-1/2 transform -translate-x-1/2">
            <div className="w-2 h-2 bg-white rounded-full"></div>
            <div className="w-1 h-1 bg-white rounded-full absolute -top-1 left-1/2 transform -translate-x-1/2"></div>
            <div className="w-1 h-1 bg-white rounded-full absolute -top-1 right-1/2 transform translate-x-1/2"></div>
          </div>
          
          {/* Tassel */}
          <div className="absolute top-0 right-0 w-1 h-3 bg-blue-600 rounded-r-full"></div>
          <div className="absolute top-1 right-1 w-2 h-1 bg-blue-600 rounded-full"></div>
        </div>
      </div>
      
      {/* Text */}
      <div className="flex flex-col">
        <span className="font-bold text-black text-lg leading-tight">COSTAATT</span>
        <span className="text-blue-600 text-xs leading-tight">
          College of Science, Technology &<br />
          Applied Arts of Trinidad & Tobago
        </span>
      </div>
    </div>
  )
}
