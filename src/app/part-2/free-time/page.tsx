"use client"

import { useEffect, useState } from 'react'
import { useWorkshopStore } from '@/lib/store'
import { Layout } from '@/components/layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { Logo } from '@/components/logo'
import { Clock, Calendar, Download, ArrowRight, ArrowLeft, Plus, Target, Zap } from 'lucide-react'
import Link from 'next/link'

export default function FreeTimePage() {
  const { setCurrentSection } = useWorkshopStore()
  const [selectedTasks, setSelectedTasks] = useState<string[]>([])
  const [minutesSaved, setMinutesSaved] = useState(120)
  const [reallocationPlan, setReallocationPlan] = useState({
    debates: 0,
    peerReview: 0,
    projects: 0,
    officeHours: 0,
    research: 0,
    collaboration: 0
  })

  useEffect(() => {
    setCurrentSection('part-2')
  }, [setCurrentSection])

  const lowStakesTasks = [
    'Multiple choice quizzes',
    'Flashcards creation',
    'Practice problem sets',
    'Reading comprehension checks',
    'Vocabulary exercises',
    'Basic fact verification',
    'Simple calculations',
    'Format checking',
    'Grammar review',
    'Citation formatting'
  ]

  const highImpactActivities = [
    { name: 'Class Debates', description: 'Structured discussions on complex topics', icon: Target },
    { name: 'Peer Review', description: 'Student feedback on each other\'s work', icon: Target },
    { name: 'Project Work', description: 'Extended, creative assignments', icon: Target },
    { name: 'Office Hours', description: 'One-on-one student support', icon: Target },
    { name: 'Research Time', description: 'Exploring new teaching methods', icon: Target },
    { name: 'Collaboration', description: 'Working with other faculty', icon: Target }
  ]

  const handleTaskToggle = (task: string) => {
    setSelectedTasks(prev => 
      prev.includes(task) 
        ? prev.filter(t => t !== task)
        : [...prev, task]
    )
  }

  const handleReallocationChange = (activity: string, value: number) => {
    setReallocationPlan(prev => ({
      ...prev,
      [activity]: Math.max(0, value)
    }))
  }

  const totalReallocated = Object.values(reallocationPlan).reduce((sum, value) => sum + value, 0)
  const remainingTime = minutesSaved - totalReallocated

  const generateCalendarEvent = () => {
    const event = {
      title: 'AI-Enhanced Teaching Time',
      description: `Time reallocated from automated tasks to high-impact activities. Total: ${minutesSaved} minutes`,
      duration: minutesSaved,
      activities: Object.entries(reallocationPlan)
        .filter(([_, minutes]) => minutes > 0)
        .map(([activity, minutes]) => `${activity}: ${minutes} minutes`)
    }
    
    // In a real app, this would generate an .ics file
    alert('Calendar export functionality would generate an .ics file here.')
    return event
  }

  const exportPlan = () => {
    const plan = `# Time Reallocation Plan

## Automated Tasks (${selectedTasks.length} selected)
${selectedTasks.map(task => `- ${task}`).join('\n')}

## Time Savings
Total minutes saved per week: ${minutesSaved}

## Reallocation Plan
${Object.entries(reallocationPlan)
  .filter(([_, minutes]) => minutes > 0)
  .map(([activity, minutes]) => `- ${activity}: ${minutes} minutes`)
  .join('\n')}

## Summary
- Time saved: ${minutesSaved} minutes
- Time reallocated: ${totalReallocated} minutes
- Remaining: ${remainingTime} minutes

Generated on: ${new Date().toLocaleDateString()}
`
    
    const blob = new Blob([plan], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'time-reallocation-plan.md'
    a.click()
    URL.revokeObjectURL(url)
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
            <Clock className="h-4 w-4 mr-2" />
            Time Reallocation Planner
          </div>
          <h1 className="text-4xl font-bold">Transform Time into Impact</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Identify low-stakes tasks that can be automated with AI, then plan how to reallocate 
            that time to high-impact teaching activities that truly matter.
          </p>
        </div>

        {/* Step 1: Identify Low-Stakes Tasks */}
        <Card>
          <CardHeader>
            <CardTitle>Step 1: Identify Automation Opportunities</CardTitle>
            <CardDescription>
              Select tasks that can be automated with AI to free up your time
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              {lowStakesTasks.map((task) => (
                <div key={task} className="flex items-start space-x-3 p-3 border rounded-lg">
                  <Checkbox
                    checked={selectedTasks.includes(task)}
                    onCheckedChange={() => handleTaskToggle(task)}
                  />
                  <span className="text-sm">{task}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-4 p-3 bg-muted rounded-lg">
              <div className="text-sm font-medium">
                Selected: {selectedTasks.length} tasks
              </div>
              <div className="text-xs text-muted-foreground">
                Each selected task represents potential time savings through AI automation
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Step 2: Calculate Time Savings */}
        <Card>
          <CardHeader>
            <CardTitle>Step 2: Estimate Time Savings</CardTitle>
            <CardDescription>
              How many minutes per week could you save through automation?
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Minutes saved per week</label>
                <div className="flex items-center space-x-3 mt-2">
                  <Input
                    type="number"
                    value={minutesSaved}
                    onChange={(e) => setMinutesSaved(parseInt(e.target.value) || 0)}
                    min="0"
                    max="1000"
                    className="w-32"
                  />
                  <span className="text-sm text-muted-foreground">minutes</span>
                </div>
              </div>
              
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Clock className="h-4 w-4 text-blue-600" />
                  <span className="font-medium text-blue-800">Time Savings Preview</span>
                </div>
                <div className="text-sm text-blue-700">
                  <p>• Per week: {minutesSaved} minutes</p>
                  <p>• Per month: {minutesSaved * 4} minutes</p>
                  <p>• Per semester: {minutesSaved * 16} minutes</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Step 3: Plan Reallocation */}
        <Card>
          <CardHeader>
            <CardTitle>Step 3: Plan Your Reallocation</CardTitle>
            <CardDescription>
              How will you use your newly available time for high-impact activities?
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {highImpactActivities.map((activity) => (
                  <div key={activity.name} className="p-4 border rounded-lg space-y-3">
                    <div className="flex items-center space-x-2">
                      <activity.icon className="h-4 w-4 text-primary" />
                      <h4 className="font-medium text-sm">{activity.name}</h4>
                    </div>
                    <p className="text-xs text-muted-foreground">{activity.description}</p>
                    <div className="flex items-center space-x-2">
                      <Input
                        type="number"
                        value={reallocationPlan[activity.name.toLowerCase().replace(/\s+/g, '') as keyof typeof reallocationPlan]}
                        onChange={(e) => handleReallocationChange(
                          activity.name.toLowerCase().replace(/\s+/g, '') as keyof typeof reallocationPlan,
                          parseInt(e.target.value) || 0
                        )}
                        min="0"
                        max={minutesSaved}
                        className="w-20 text-xs"
                        placeholder="0"
                      />
                      <span className="text-xs text-muted-foreground">minutes</span>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Time Balance */}
              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="text-2xl font-bold text-green-600 mb-1">{minutesSaved}</div>
                  <div className="text-sm text-green-700">Total Available</div>
                </div>
                
                <div className="text-center p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600 mb-1">{totalReallocated}</div>
                  <div className="text-sm text-blue-700">Reallocated</div>
                </div>
                
                <div className={`text-center p-4 border rounded-lg ${
                  remainingTime >= 0 
                    ? 'bg-gray-50 border-gray-200' 
                    : 'bg-red-50 border-red-200'
                }`}>
                  <div className={`text-2xl font-bold mb-1 ${
                    remainingTime >= 0 ? 'text-gray-600' : 'text-red-600'
                  }`}>
                    {remainingTime}
                  </div>
                  <div className={`text-sm ${
                    remainingTime >= 0 ? 'text-gray-700' : 'text-red-700'
                  }`}>
                    {remainingTime >= 0 ? 'Remaining' : 'Over-allocated'}
                  </div>
                </div>
              </div>
              
              {remainingTime < 0 && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-700">
                    ⚠️ You've allocated more time than available. Consider reducing some allocations.
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Implementation Tips */}
        <Card>
          <CardHeader>
            <CardTitle>Implementation Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="font-semibold">Getting Started</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Start with one or two automated tasks</li>
                  <li>• Track actual time savings vs. estimates</li>
                  <li>• Gradually increase automation over time</li>
                  <li>• Get student feedback on new activities</li>
                </ul>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold">Maximizing Impact</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Focus on activities that improve learning outcomes</li>
                  <li>• Use saved time for personalized student support</li>
                  <li>• Experiment with new teaching methods</li>
                  <li>• Collaborate with colleagues on innovative approaches</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Export and Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Export Your Plan</CardTitle>
            <CardDescription>
              Save your time reallocation plan for future reference
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <Button onClick={exportPlan} className="gap-2">
                <Download className="h-4 w-4" />
                Export Markdown Plan
              </Button>
              
              <Button variant="outline" onClick={generateCalendarEvent} className="gap-2">
                <Calendar className="h-4 w-4" />
                Generate Calendar Event
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between items-center pt-8">
          <Link href="/part-2/fact-check">
            <Button variant="outline" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Fact-Checking
            </Button>
          </Link>
          
          <Link href="/part-3">
            <Button className="gap-2">
              Next: Workflow Automation
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </Layout>
  )
}
