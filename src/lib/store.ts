import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface SectionProgress {
  id: string
  title: string
  completed: boolean
  score?: number
  notes?: string
  reflections?: string[]
  lastAccessed?: Date
}

export interface PromptDraft {
  id: string
  originalPrompt: string
  improvedPrompt: string
  rubric: {
    goal: boolean
    constraints: boolean
    evidence: boolean
    outputFormat: boolean
    tone: boolean
  }
  score: number
  createdAt: Date
}

export interface WorkflowSpec {
  id: string
  name: string
  description: string
  trigger: string
  processor: string
  actions: string[]
  output: string
  createdAt: Date
}

export interface WorkshopState {
  // Progress tracking
  sections: SectionProgress[]
  currentSection: string
  overallProgress: number
  
  // User data
  notes: string
  ideasBacklog: string[]
  
  // Workshop content
  promptDrafts: PromptDraft[]
  workflows: WorkflowSpec[]
  
  // Critical thinking data
  criticalThinkingResponses: {
    refined: number
    accepted: number
    total: number
  }
  
  // Actions
  setCurrentSection: (sectionId: string) => void
  completeSection: (sectionId: string, data?: Partial<SectionProgress>) => void
  updateNotes: (notes: string) => void
  addIdeaToBacklog: (idea: string) => void
  savePromptDraft: (draft: Omit<PromptDraft, 'id' | 'createdAt'>) => void
  saveWorkflow: (workflow: Omit<WorkflowSpec, 'id' | 'createdAt'>) => void
  recordCriticalThinkingResponse: (refined: boolean) => void
  resetWorkshop: () => void
  exportData: () => string
}

const initialSections: SectionProgress[] = [
  { id: 'landing', title: 'Workshop Overview', completed: false },
  { id: 'part-1', title: 'Mindset & Critical Thinking', completed: false },
  { id: 'part-2', title: 'Teaching Students to Think with AI', completed: false },
  { id: 'part-3', title: 'Workflow Automation', completed: false },
  { id: 'part-4', title: 'Wrap-up & Resources', completed: false },
]

export const useWorkshopStore = create<WorkshopState>()(
  persist(
    (set, get) => ({
      // Initial state
      sections: initialSections,
      currentSection: 'landing',
      overallProgress: 0,
      notes: '',
      ideasBacklog: [],
      promptDrafts: [],
      workflows: [],
      criticalThinkingResponses: {
        refined: 0,
        accepted: 0,
        total: 0,
      },

      // Actions
      setCurrentSection: (sectionId: string) => {
        set({ currentSection: sectionId })
        // Mark as accessed
        set((state) => ({
          sections: state.sections.map(section =>
            section.id === sectionId
              ? { ...section, lastAccessed: new Date() }
              : section
          )
        }))
      },

      completeSection: (sectionId: string, data?: Partial<SectionProgress>) => {
        set((state) => ({
          sections: state.sections.map(section =>
            section.id === sectionId
              ? { ...section, completed: true, ...data }
              : section
          )
        }))
        
        // Recalculate overall progress
        const updatedSections = get().sections
        const completedCount = updatedSections.filter(s => s.completed).length
        const progress = Math.round((completedCount / updatedSections.length) * 100)
        set({ overallProgress: progress })
      },

      updateNotes: (notes: string) => set({ notes }),

      addIdeaToBacklog: (idea: string) => {
        set((state) => ({
          ideasBacklog: [...state.ideasBacklog, idea]
        }))
      },

      savePromptDraft: (draftData) => {
        const draft: PromptDraft = {
          ...draftData,
          id: `prompt-${Date.now()}`,
          createdAt: new Date(),
        }
        set((state) => ({
          promptDrafts: [...state.promptDrafts, draft]
        }))
      },

      saveWorkflow: (workflowData) => {
        const workflow: WorkflowSpec = {
          ...workflowData,
          id: `workflow-${Date.now()}`,
          createdAt: new Date(),
        }
        set((state) => ({
          workflows: [...state.workflows, workflow]
        }))
      },

      recordCriticalThinkingResponse: (refined: boolean) => {
        set((state) => ({
          criticalThinkingResponses: {
            refined: state.criticalThinkingResponses.refined + (refined ? 1 : 0),
            accepted: state.criticalThinkingResponses.accepted + (refined ? 0 : 1),
            total: state.criticalThinkingResponses.total + 1,
          }
        }))
      },

      resetWorkshop: () => {
        set({
          sections: initialSections,
          currentSection: 'landing',
          overallProgress: 0,
          notes: '',
          ideasBacklog: [],
          promptDrafts: [],
          workflows: [],
          criticalThinkingResponses: {
            refined: 0,
            accepted: 0,
            total: 0,
          },
        })
      },

      exportData: () => {
        const state = get()
        return JSON.stringify(state, null, 2)
      },
    }),
    {
      name: 'ai-workshop-state-v1',
      version: 1,
    }
  )
)
