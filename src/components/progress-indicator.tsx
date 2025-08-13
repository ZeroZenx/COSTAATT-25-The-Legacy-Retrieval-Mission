"use client"

import { useWorkshopStore } from '@/lib/store'
import { Progress } from './ui/progress'

interface ProgressIndicatorProps {
  progress: number
}

export function ProgressIndicator({ progress }: ProgressIndicatorProps) {
  const { sections } = useWorkshopStore()
  const completedSections = sections.filter(s => s.completed).length
  const totalSections = sections.length

  if (progress === 0) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-background border-t p-4 z-40">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium">Workshop Progress</span>
          <div className="w-48">
            <Progress value={progress} className="h-2" />
          </div>
          <span className="text-sm text-muted-foreground">
            {completedSections} of {totalSections} modules completed
          </span>
        </div>
        
        <div className="text-right">
          <span className="text-2xl font-bold text-primary">{progress}%</span>
          <div className="text-xs text-muted-foreground">Complete</div>
        </div>
      </div>
    </div>
  )
}
