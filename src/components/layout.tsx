"use client"

import { useState } from 'react'
import { useWorkshopStore } from '@/lib/store'
import { Header } from './header'
import { Navigation } from './navigation'
import { Sidebar } from './sidebar'
import { ProgressIndicator } from './progress-indicator'

interface LayoutProps {
  children: React.ReactNode
}

export function Layout({ children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { currentSection, overallProgress } = useWorkshopStore()

  return (
    <div className="min-h-screen bg-background">
      <Header 
        progress={overallProgress}
        onMenuClick={() => setSidebarOpen(!sidebarOpen)}
      />
      
      <div className="flex">
        {/* Left Navigation */}
        <Navigation currentSection={currentSection} />
        
        {/* Main Content */}
        <main className="flex-1 px-6 py-8 lg:px-8">
          <div className="mx-auto max-w-4xl">
            {children}
          </div>
        </main>
        
        {/* Right Sidebar */}
        <Sidebar 
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
      </div>
      
      {/* Progress Indicator */}
      <ProgressIndicator progress={overallProgress} />
    </div>
  )
}
