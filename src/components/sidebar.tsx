"use client"

import { useState } from 'react'
import { useWorkshopStore } from '@/lib/store'
import { Button } from './ui/button'
import { Textarea } from './ui/textarea'
import { Input } from './ui/input'
import { X, Plus, Download, Save } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { notes, ideasBacklog, updateNotes, addIdeaToBacklog } = useWorkshopStore()
  const [newIdea, setNewIdea] = useState('')

  const handleAddIdea = () => {
    if (newIdea.trim()) {
      addIdeaToBacklog(newIdea.trim())
      setNewIdea('')
    }
  }

  const handleExportNotes = () => {
    const content = `AI Workshop Notes\n\n${notes}\n\nIdeas Backlog:\n${ideasBacklog.map(idea => `- ${idea}`).join('\n')}`
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'ai-workshop-notes.txt'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={cn(
        "fixed right-0 top-16 z-50 h-[calc(100vh-4rem)] w-80 bg-background border-l transform transition-transform duration-300 ease-in-out lg:relative lg:top-0 lg:z-auto",
        isOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"
      )}>
        <div className="flex flex-col h-full p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">Workshop Tools</h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="lg:hidden"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Notes Panel */}
          <div className="flex-1 space-y-6">
            <div>
              <h3 className="text-sm font-medium mb-3">Notes</h3>
              <Textarea
                placeholder="Take notes during the workshop..."
                value={notes}
                onChange={(e) => updateNotes(e.target.value)}
                className="min-h-[120px] resize-none"
              />
              <div className="flex justify-between items-center mt-2">
                <span className="text-xs text-muted-foreground">
                  {notes.length} characters
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => updateNotes('')}
                  className="text-xs"
                >
                  Clear
                </Button>
              </div>
            </div>

            {/* Ideas Backlog */}
            <div>
              <h3 className="text-sm font-medium mb-3">Ideas Backlog</h3>
              <div className="space-y-2 mb-3">
                {ideasBacklog.map((idea, index) => (
                  <div
                    key={index}
                    className="p-3 bg-muted rounded-lg text-sm"
                  >
                    {idea}
                  </div>
                ))}
                {ideasBacklog.length === 0 && (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    No ideas yet. Add your first one below!
                  </p>
                )}
              </div>
              
              <div className="flex space-x-2">
                <Input
                  placeholder="Add a new idea..."
                  value={newIdea}
                  onChange={(e) => setNewIdea(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddIdea()}
                  className="flex-1"
                />
                <Button
                  size="sm"
                  onClick={handleAddIdea}
                  disabled={!newIdea.trim()}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="pt-6 border-t space-y-3">
            <Button
              onClick={handleExportNotes}
              variant="outline"
              className="w-full gap-2"
            >
              <Download className="h-4 w-4" />
              Export Notes
            </Button>
            <Button
              variant="secondary"
              className="w-full gap-2"
            >
              <Save className="h-4 w-4" />
              Save Progress
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
