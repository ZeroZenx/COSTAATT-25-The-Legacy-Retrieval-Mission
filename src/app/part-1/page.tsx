"use client"

import { useEffect, useState } from 'react'
import { useWorkshopStore } from '@/lib/store'
import { Layout } from '@/components/layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Logo } from '@/components/logo'
import { Brain, CheckCircle, AlertCircle, ArrowRight, Lightbulb } from 'lucide-react'
import Link from 'next/link'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'

export default function Part1Page() {
  const { setCurrentSection, completeSection, criticalThinkingResponses, recordCriticalThinkingResponse } = useWorkshopStore()
  const [selectedChoice, setSelectedChoice] = useState<'refined' | 'accepted' | null>(null)
  const [reflection, setReflection] = useState('')
  const [showChart, setShowChart] = useState(false)

  useEffect(() => {
    setCurrentSection('part-1')
  }, [setCurrentSection])

  const handleChoice = (choice: 'refined' | 'accepted') => {
    setSelectedChoice(choice)
    recordCriticalThinkingResponse(choice === 'refined')
  }

  const handleComplete = () => {
    if (selectedChoice && reflection.trim()) {
      completeSection('part-1', {
        reflections: [`Choice: ${selectedChoice}, Reflection: ${reflection}`]
      })
    }
  }

  const chartData = [
    { name: 'Refined', value: criticalThinkingResponses.refined, color: '#10b981' },
    { name: 'Accepted', value: criticalThinkingResponses.accepted, color: '#ef4444' }
  ]

  const totalResponses = criticalThinkingResponses.total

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
            <Brain className="h-4 w-4 mr-2" />
            Part 1: Mindset & Critical Thinking
          </div>
          <h1 className="text-4xl font-bold">Developing AI-Critical Mindsets</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Understand the psychology behind AI acceptance and learn to develop metacognitive awareness 
            that helps you and your students think critically about AI outputs.
          </p>
        </div>

        {/* Metacognitive Laziness Explainer */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Lightbulb className="h-5 w-5 text-yellow-500" />
              <span>Understanding Metacognitive Laziness</span>
            </CardTitle>
            <CardDescription>
              Why we tend to accept AI answers without critical examination
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Metacognitive laziness is the tendency to accept information at face value without 
              engaging in critical analysis. When AI provides seemingly authoritative answers, 
              our brains often take the path of least resistance.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="font-semibold text-red-600">The Problem</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• AI responses appear confident and well-structured</li>
                  <li>• We trust the technology without verification</li>
                  <li>• Critical thinking requires cognitive effort</li>
                  <li>• We may not have the expertise to question AI</li>
                </ul>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold text-green-600">The Solution</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Develop a questioning mindset</li>
                  <li>• Always verify AI claims with sources</li>
                  <li>• Use AI as a starting point, not final answer</li>
                  <li>• Build fact-checking habits</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Critical Thinking Check Widget */}
        <Card>
          <CardHeader>
            <CardTitle>Critical Thinking Check</CardTitle>
            <CardDescription>
              Reflect on your AI interaction habits. When you last used AI, did you accept the first answer 
              or refine your approach?
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Choice Selection */}
            <div className="space-y-4">
              <h4 className="font-medium">What did you do?</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <button
                  onClick={() => handleChoice('refined')}
                  className={`p-4 border-2 rounded-lg text-left transition-all ${
                    selectedChoice === 'refined'
                      ? 'border-primary bg-primary/5'
                      : 'border-muted hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <CheckCircle className={`h-5 w-5 ${
                      selectedChoice === 'refined' ? 'text-primary' : 'text-muted-foreground'
                    }`} />
                    <div>
                      <div className="font-medium">I refined and improved</div>
                      <div className="text-sm text-muted-foreground">
                        I iterated on prompts, asked follow-ups, or verified the information
                      </div>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => handleChoice('accepted')}
                  className={`p-4 border-2 rounded-lg text-left transition-all ${
                    selectedChoice === 'accepted'
                      ? 'border-primary bg-primary/5'
                      : 'border-muted hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <AlertCircle className={`h-5 w-5 ${
                      selectedChoice === 'accepted' ? 'text-primary' : 'text-muted-foreground'
                    }`} />
                    <div>
                      <div className="font-medium">I accepted the first answer</div>
                      <div className="text-sm text-muted-foreground">
                        I used the AI response as-is without further refinement
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* Reflection Input */}
            {selectedChoice && (
              <div className="space-y-3">
                <h4 className="font-medium">Reflection</h4>
                <Textarea
                  placeholder="What did you learn from this interaction? How could you improve your approach next time?"
                  value={reflection}
                  onChange={(e) => setReflection(e.target.value)}
                  className="min-h-[100px]"
                />
              </div>
            )}

            {/* Community Data */}
            {totalResponses > 0 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">Community Insights</h4>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowChart(!showChart)}
                  >
                    {showChart ? 'Hide' : 'Show'} Chart
                  </Button>
                </div>
                
                {showChart && (
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={chartData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                )}
                
                <div className="text-center text-sm text-muted-foreground">
                  Based on {totalResponses} responses from faculty across sessions
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex justify-between items-center pt-4">
              <Link href="/">
                <Button variant="outline">← Back to Overview</Button>
              </Link>
              
              {selectedChoice && reflection.trim() && (
                <Button onClick={handleComplete} className="gap-2">
                  Complete Part 1
                  <ArrowRight className="h-4 w-4" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Key Takeaways */}
        <Card>
          <CardHeader>
            <CardTitle>Key Takeaways</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="font-semibold">For You</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Recognize when you're accepting AI answers uncritically</li>
                  <li>• Build habits of verification and refinement</li>
                  <li>• Use AI as a thinking partner, not a replacement</li>
                </ul>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold">For Your Students</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Model critical AI engagement</li>
                  <li>• Teach fact-checking strategies</li>
                  <li>• Encourage iterative prompt refinement</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between items-center pt-8">
          <Link href="/">
            <Button variant="outline">← Workshop Overview</Button>
          </Link>
          
          <Link href="/part-2">
            <Button className="gap-2">
              Next: Teaching Students to Think with AI
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </Layout>
  )
}
