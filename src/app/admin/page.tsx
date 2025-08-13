"use client"

import { useEffect, useState } from 'react'
import { useWorkshopStore } from '@/lib/store'
import { Layout } from '@/components/layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Logo } from '@/components/logo'
import { Settings, Download, Upload, Save, Trash2, Plus, Edit, Eye, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function AdminPage() {
  const { setCurrentSection, exportData, resetWorkshop } = useWorkshopStore()
  const [activeTab, setActiveTab] = useState<'content' | 'data' | 'settings'>('content')
  const [workshopContent, setWorkshopContent] = useState({
    title: 'Teaching & Learning with AI — From Critical Thinking to Workflow Automation',
    description: 'A comprehensive workshop for faculty to develop AI-enhanced teaching skills',
    duration: '3-4 hours',
    goals: [
      'Understand the psychology behind AI acceptance vs. critical engagement',
      'Master prompt engineering for educational contexts',
      'Learn to fact-check AI responses using CRAAP methodology',
      'Design time-saving workflows that enhance student learning',
      'Build a personal toolkit of AI-enhanced teaching strategies'
    ]
  })
  const [newGoal, setNewGoal] = useState('')
  const [editingIndex, setEditingIndex] = useState<number | null>(null)

  useEffect(() => {
    setCurrentSection('admin')
  }, [setCurrentSection])

  const handleAddGoal = () => {
    if (newGoal.trim()) {
      setWorkshopContent(prev => ({
        ...prev,
        goals: [...prev.goals, newGoal.trim()]
      }))
      setNewGoal('')
    }
  }

  const handleEditGoal = (index: number) => {
    setEditingIndex(index)
  }

  const handleSaveGoal = (index: number, value: string) => {
    if (value.trim()) {
      setWorkshopContent(prev => ({
        ...prev,
        goals: prev.goals.map((goal, i) => i === index ? value.trim() : goal)
      }))
      setEditingIndex(null)
    }
  }

  const handleDeleteGoal = (index: number) => {
    setWorkshopContent(prev => ({
      ...prev,
      goals: prev.goals.filter((_, i) => i !== index)
    }))
  }

  const handleExportData = () => {
    const data = exportData()
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'ai-workshop-data.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleResetWorkshop = () => {
    if (confirm('Are you sure you want to reset the workshop? This will clear all progress and data.')) {
      resetWorkshop()
      alert('Workshop has been reset successfully.')
    }
  }

  const handleImportData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target?.result as string)
          // In a real app, you'd validate and import this data
          alert('Data import functionality would be implemented here.')
        } catch (error) {
          alert('Invalid JSON file. Please check the format.')
        }
      }
      reader.readAsText(file)
    }
  }

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          {/* COSTAATT Logo */}
          <div className="flex justify-center mb-4">
            <Logo size="md" />
          </div>
          
          <div className="inline-flex items-center px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
            <Settings className="h-4 w-4 mr-2" />
            Admin Panel
          </div>
          <h1 className="text-4xl font-bold">Workshop Administration</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Manage workshop content, view participant data, and configure settings. 
            This panel is for workshop facilitators and administrators.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-1 bg-muted p-1 rounded-lg">
          <button
            onClick={() => setActiveTab('content')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'content'
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Edit className="h-4 w-4 inline mr-2" />
            Content Management
          </button>
          <button
            onClick={() => setActiveTab('data')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'data'
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Eye className="h-4 w-4 inline mr-2" />
            Data & Analytics
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'settings'
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Settings className="h-4 w-4 inline mr-2" />
            Settings
          </button>
        </div>

        {/* Content Management Tab */}
        {activeTab === 'content' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Workshop Information</CardTitle>
                <CardDescription>
                  Edit basic workshop details and description
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Workshop Title</label>
                  <Input
                    value={workshopContent.title}
                    onChange={(e) => setWorkshopContent(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Enter workshop title"
                  />
                </div>
                
                <div>
                  <label className="text-sm font-medium">Description</label>
                  <Textarea
                    value={workshopContent.description}
                    onChange={(e) => setWorkshopContent(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Enter workshop description"
                    rows={3}
                  />
                </div>
                
                <div>
                  <label className="text-sm font-medium">Duration</label>
                  <Input
                    value={workshopContent.duration}
                    onChange={(e) => setWorkshopContent(prev => ({ ...prev, duration: e.target.value }))}
                    placeholder="e.g., 3-4 hours"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Learning Goals</CardTitle>
                <CardDescription>
                  Manage the workshop's learning objectives
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {workshopContent.goals.map((goal, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      {editingIndex === index ? (
                        <>
                          <Input
                            value={goal}
                            onChange={(e) => {
                              const newGoals = [...workshopContent.goals]
                              newGoals[index] = e.target.value
                              setWorkshopContent(prev => ({ ...prev, goals: newGoals }))
                            }}
                            className="flex-1"
                          />
                          <Button
                            size="sm"
                            onClick={() => handleSaveGoal(index, goal)}
                          >
                            Save
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setEditingIndex(null)}
                          >
                            Cancel
                          </Button>
                        </>
                      ) : (
                        <>
                          <span className="flex-1 text-sm">{goal}</span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEditGoal(index)}
                          >
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDeleteGoal(index)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </>
                      )}
                    </div>
                  ))}
                </div>
                
                <div className="flex space-x-3">
                  <Input
                    value={newGoal}
                    onChange={(e) => setNewGoal(e.target.value)}
                    placeholder="Add a new learning goal..."
                    className="flex-1"
                  />
                  <Button onClick={handleAddGoal} disabled={!newGoal.trim()}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Data & Analytics Tab */}
        {activeTab === 'data' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Participant Data</CardTitle>
                <CardDescription>
                  Export and manage workshop participant data
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2">Export Data</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Download all workshop data including progress, notes, and responses
                    </p>
                    <Button onClick={handleExportData} className="w-full gap-2">
                      <Download className="h-4 w-4" />
                      Export JSON Data
                    </Button>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2">Import Data</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Import workshop data from a previous session or backup
                    </p>
                    <div className="relative">
                      <input
                        type="file"
                        accept=".json"
                        onChange={handleImportData}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                      <Button variant="outline" className="w-full gap-2">
                        <Upload className="h-4 w-4" />
                        Choose File
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Analytics Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <div className="text-2xl font-bold text-primary mb-1">0</div>
                    <div className="text-sm text-muted-foreground">Total Participants</div>
                  </div>
                  
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <div className="text-2xl font-bold text-green-600 mb-1">0%</div>
                    <div className="text-sm text-muted-foreground">Average Completion</div>
                  </div>
                  
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <div className="text-2xl font-bold text-blue-600 mb-1">0</div>
                    <div className="text-sm text-muted-foreground">Active Sessions</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Workshop Settings</CardTitle>
                <CardDescription>
                  Configure workshop behavior and preferences
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 border rounded-lg">
                  <h4 className="font-medium mb-2">Data Management</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Reset the workshop to clear all participant data and progress
                  </p>
                  <Button
                    variant="destructive"
                    onClick={handleResetWorkshop}
                    className="gap-2"
                  >
                    <Trash2 className="h-4 w-4" />
                    Reset Workshop
                  </Button>
                </div>
                
                <div className="p-4 border rounded-lg">
                  <h4 className="font-medium mb-2">Access Control</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    This admin panel is accessible locally only for security
                  </p>
                  <div className="text-xs text-muted-foreground">
                    Admin access is restricted to local development environment
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-center pt-8">
          <Link href="/">
            <Button variant="outline" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Workshop
            </Button>
          </Link>
        </div>
      </div>
    </Layout>
  )
}
