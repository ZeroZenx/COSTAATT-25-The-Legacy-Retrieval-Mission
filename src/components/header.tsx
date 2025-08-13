"use client"

import { useState } from 'react'
import { useWorkshopStore } from '@/lib/store'
import { ThemeToggle } from './theme-toggle'
import { Button } from './ui/button'
import { Progress } from './ui/progress'
import { Logo } from './logo'
import { Play, Menu } from 'lucide-react'

interface HeaderProps {
  progress: number
  onMenuClick: () => void
}

export function Header({ progress, onMenuClick }: HeaderProps) {
  const { currentSection, sections } = useWorkshopStore()
  const [showResume, setShowResume] = useState(false)

  const currentSectionData = sections.find(s => s.id === currentSection)
  const hasProgress = progress > 0

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo and Title */}
        <div className="flex items-center space-x-4">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 hover:bg-accent rounded-md"
          >
            <Menu className="h-5 w-5" />
          </button>
          
          <div className="flex items-center space-x-2">
            <Logo size="sm" />
            <div>
              <h1 className="text-lg font-semibold">AI Workshop</h1>
              <p className="text-xs text-muted-foreground">
                Teaching & Learning with AI
              </p>
            </div>
          </div>
        </div>

        {/* Progress and Actions */}
        <div className="flex items-center space-x-4">
          {/* Progress Bar */}
          {hasProgress && (
            <div className="hidden md:flex items-center space-x-3">
              <span className="text-sm text-muted-foreground">Progress</span>
              <div className="w-32">
                <Progress value={progress} className="h-2" />
              </div>
              <span className="text-sm font-medium">{progress}%</span>
            </div>
          )}

          {/* Resume Button */}
          {hasProgress && currentSection !== 'landing' && (
            <div className="relative">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowResume(!showResume)}
                className="gap-2"
              >
                <Play className="h-4 w-4" />
                Resume
              </Button>
              
              {showResume && (
                <div className="absolute top-full right-0 mt-2 w-64 bg-popover border rounded-lg shadow-lg p-4 z-50">
                  <h3 className="font-medium mb-2">Continue where you left off</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    {currentSectionData?.title}
                  </p>
                  <Button 
                    size="sm" 
                    className="w-full"
                    onClick={() => setShowResume(false)}
                  >
                    Continue
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* Theme Toggle */}
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
