"use client"

import { useEffect, useState } from 'react'
import { useWorkshopStore } from '@/lib/store'
import { Layout } from '@/components/layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Logo } from '@/components/logo'
import { Zap, Play, Copy, ArrowRight, ArrowLeft, Settings, Download, Plus } from 'lucide-react'
import Link from 'next/link'

export default function Part3Page() {
  const { setCurrentSection, completeSection } = useWorkshopStore()
  const [activeTab, setActiveTab] = useState<'demo' | 'builder'>('demo')
  const [pipelineData, setPipelineData] = useState({
    trigger: 'Student submissions received',
    processor: 'AI rubric scoring',
    actions: ['Generate feedback', 'Create draft emails'],
    output: 'Scored submissions with feedback'
  })
  const [simulationResults, setSimulationResults] = useState<any[]>([])
  const [isSimulating, setIsSimulating] = useState(false)

  useEffect(() => {
    setCurrentSection('part-3')
  }, [setCurrentSection])

  const handleSimulate = () => {
    setIsSimulating(true)
    // Simulate processing delay
    setTimeout(() => {
      const results = [
        { student: 'John Doe', score: 85, feedback: 'Strong analysis, consider adding more examples', email: 'draft_email_1.txt' },
        { student: 'Jane Smith', score: 92, feedback: 'Excellent work, well-structured arguments', email: 'draft_email_2.txt' },
        { student: 'Mike Johnson', score: 78, feedback: 'Good start, needs more depth in conclusion', email: 'draft_email_3.txt' }
      ]
      setSimulationResults(results)
      setIsSimulating(false)
    }, 2000)
  }

  const handleComplete = () => {
    completeSection('part-3')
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
            <Zap className="h-4 w-4 mr-2" />
            Part 3: Workflow Automation
          </div>
          <h1 className="text-4xl font-bold">Transform Chaos into Click</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Learn to build intelligent workflows that automate routine tasks and free up time 
            for meaningful student interactions and high-impact teaching activities.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-1 bg-muted p-1 rounded-lg">
          <button
            onClick={() => setActiveTab('demo')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'demo'
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Play className="h-4 w-4 inline mr-2" />
            Live Demo
          </button>
          <button
            onClick={() => setActiveTab('builder')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'builder'
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Settings className="h-4 w-4 inline mr-2" />
            Workflow Builder
          </button>
        </div>

        {/* Live Demo Tab */}
        {activeTab === 'demo' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Chaos→Click Pipeline Demo</CardTitle>
                <CardDescription>
                  See how a simple workflow can transform student submissions into actionable insights
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Pipeline Visualization */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="text-center space-y-3">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                      <span className="text-blue-600 font-bold text-sm">1</span>
                    </div>
                    <h4 className="font-medium text-sm">Trigger</h4>
                    <Input
                      value={pipelineData.trigger}
                      onChange={(e) => setPipelineData(prev => ({ ...prev, trigger: e.target.value }))}
                      className="text-xs"
                    />
                  </div>
                  
                  <div className="text-center space-y-3">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                      <span className="text-green-600 font-bold text-sm">2</span>
                    </div>
                    <h4 className="font-medium text-sm">Processor</h4>
                    <Input
                      value={pipelineData.processor}
                      onChange={(e) => setPipelineData(prev => ({ ...prev, processor: e.target.value }))}
                      className="text-xs"
                    />
                  </div>
                  
                  <div className="text-center space-y-3">
                    <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                      <span className="text-purple-600 font-bold text-sm">3</span>
                    </div>
                    <h4 className="font-medium text-sm">Actions</h4>
                    <Textarea
                      value={pipelineData.actions.join('\n')}
                      onChange={(e) => setPipelineData(prev => ({ ...prev, actions: e.target.value.split('\n') }))}
                      className="text-xs min-h-[60px]"
                      placeholder="One action per line"
                    />
                  </div>
                  
                  <div className="text-center space-y-3">
                    <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto">
                      <span className="text-orange-600 font-bold text-sm">4</span>
                    </div>
                    <h4 className="font-medium text-sm">Output</h4>
                    <Input
                      value={pipelineData.output}
                      onChange={(e) => setPipelineData(prev => ({ ...prev, output: e.target.value }))}
                      className="text-xs"
                    />
                  </div>
                </div>

                {/* Simulation Controls */}
                <div className="text-center">
                  <Button
                    onClick={handleSimulate}
                    disabled={isSimulating}
                    className="gap-2"
                    size="lg"
                  >
                    {isSimulating ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        Processing...
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4" />
                        Simulate Run
                      </>
                    )}
                  </Button>
                </div>

                {/* Results Table */}
                {simulationResults.length > 0 && (
                  <div className="space-y-4">
                    <h4 className="font-medium">Simulation Results</h4>
                    <div className="border rounded-lg overflow-hidden">
                      <table className="w-full">
                        <thead className="bg-muted">
                          <tr>
                            <th className="px-4 py-2 text-left text-sm font-medium">Student</th>
                            <th className="px-4 py-2 text-left text-sm font-medium">Score</th>
                            <th className="px-4 py-2 text-left text-sm font-medium">Feedback</th>
                            <th className="px-4 py-2 text-left text-sm font-medium">Email Draft</th>
                          </tr>
                        </thead>
                        <tbody>
                          {simulationResults.map((result, index) => (
                            <tr key={index} className="border-t">
                              <td className="px-4 py-2 text-sm">{result.student}</td>
                              <td className="px-4 py-2 text-sm">
                                <span className={`px-2 py-1 rounded-full text-xs ${
                                  result.score >= 90 ? 'bg-green-100 text-green-800' :
                                  result.score >= 80 ? 'bg-blue-100 text-blue-800' :
                                  'bg-yellow-100 text-yellow-800'
                                }`}>
                                  {result.score}%
                                </span>
                              </td>
                              <td className="px-4 py-2 text-sm">{result.feedback}</td>
                              <td className="px-4 py-2 text-sm">
                                <Button variant="outline" size="sm" className="text-xs">
                                  <Download className="h-3 w-3 mr-1" />
                                  Download
                                </Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {/* Workflow Builder Tab */}
        {activeTab === 'builder' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Workflow Remix Builder</CardTitle>
                <CardDescription>
                  Create custom workflows by combining pre-built components or building from scratch
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Prebuilt Workflows */}
                <div>
                  <h4 className="font-medium mb-3">Prebuilt Workflow Cards</h4>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[
                      'Discussion Summary Generator',
                      'Weekly MCQ Creator',
                      'Study Guide Builder',
                      'Accessible Notes Converter',
                      'Engagement Tracker',
                      'Custom Workflow'
                    ].map((workflow, index) => (
                      <Card key={index} className="p-4 cursor-pointer hover:bg-muted/50 transition-colors">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                            <Plus className="h-4 w-4 text-primary" />
                          </div>
                          <span className="text-sm font-medium">{workflow}</span>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Custom Workflow Form */}
                <div className="border-t pt-6">
                  <h4 className="font-medium mb-4">Build Custom Workflow</h4>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium">Workflow Name</label>
                      <Input placeholder="e.g., Student Feedback Analyzer" />
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium">Description</label>
                      <Textarea placeholder="Describe what this workflow does..." />
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium">Trigger</label>
                        <Input placeholder="What starts the workflow?" />
                      </div>
                      <div>
                        <label className="text-sm font-medium">Output</label>
                        <Input placeholder="What does it produce?" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Export Options */}
                <div className="border-t pt-6">
                  <h4 className="font-medium mb-4">Export Options</h4>
                  <div className="flex space-x-3">
                    <Button variant="outline" className="gap-2">
                      <Download className="h-4 w-4" />
                      JSON Spec
                    </Button>
                    <Button variant="outline" className="gap-2">
                      <Copy className="h-4 w-4" />
                      Markdown
                    </Button>
                    <Button variant="outline" className="gap-2">
                      <Download className="h-4 w-4" />
                      Print Card
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Key Benefits */}
        <Card>
          <CardHeader>
            <CardTitle>Why Workflow Automation?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center space-y-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto">
                  <span className="text-blue-600 text-xl">⏰</span>
                </div>
                <h4 className="font-semibold">Save Time</h4>
                <p className="text-sm text-muted-foreground">
                  Automate routine tasks and focus on what matters most
                </p>
              </div>
              
              <div className="text-center space-y-3">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto">
                  <span className="text-green-600 text-xl">🎯</span>
                </div>
                <h4 className="font-semibold">Improve Quality</h4>
                <p className="text-sm text-muted-foreground">
                  Consistent, error-free processing of student work
                </p>
              </div>
              
              <div className="text-center space-y-3">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto">
                  <span className="text-purple-600 text-xl">🚀</span>
                </div>
                <h4 className="font-semibold">Scale Up</h4>
                <p className="text-sm text-muted-foreground">
                  Handle larger classes without proportional time increase
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between items-center pt-8">
          <Link href="/part-2">
            <Button variant="outline" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Part 2
            </Button>
          </Link>
          
          <Button onClick={handleComplete} className="gap-2">
            Complete Part 3
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Layout>
  )
}
