"use client"

import { useEffect, useState } from 'react'
import { useWorkshopStore } from '@/lib/store'
import { Layout } from '@/components/layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { Logo } from '@/components/logo'
import { MessageSquare, Copy, ArrowRight, ArrowLeft, CheckCircle } from 'lucide-react'
import Link from 'next/link'

export default function PromptingPage() {
  const { setCurrentSection, savePromptDraft } = useWorkshopStore()
  const [originalPrompt, setOriginalPrompt] = useState('Write about climate change.')
  const [improvedPrompt, setImprovedPrompt] = useState('')
  const [rubric, setRubric] = useState({
    goal: false,
    constraints: false,
    evidence: false,
    outputFormat: false,
    tone: false
  })
  const [score, setScore] = useState(0)
  const [showSample, setShowSample] = useState(false)

  useEffect(() => {
    setCurrentSection('part-2')
  }, [setCurrentSection])

  useEffect(() => {
    // Calculate score based on rubric
    const checkedCount = Object.values(rubric).filter(Boolean).length
    const newScore = Math.round((checkedCount / 5) * 100)
    setScore(newScore)
  }, [rubric])

  const handleRubricChange = (key: keyof typeof rubric) => {
    setRubric(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const handleSaveDraft = () => {
    if (improvedPrompt.trim()) {
      savePromptDraft({
        originalPrompt,
        improvedPrompt,
        rubric,
        score
      })
    }
  }

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(improvedPrompt)
  }

  const samplePrompts = [
    {
      title: 'Research Assistant',
      prompt: 'Act as a research assistant for a high school student studying climate change. Provide a comprehensive overview of the main causes, focusing on human activities. Include specific examples and suggest 3-5 reliable sources for further reading. Format your response as bullet points with clear headings.'
    },
    {
      title: 'Debate Preparation',
      prompt: 'Help me prepare for a classroom debate on renewable energy vs. fossil fuels. I need to argue in favor of renewable energy. Provide 3 strong arguments with supporting evidence, 2 potential counterarguments, and effective rebuttal strategies. Present this in a structured format suitable for a 5-minute presentation.'
    },
    {
      title: 'Creative Writing',
      prompt: 'Write a short story (300-400 words) about a teenager discovering the impact of climate change in their local community. The story should be engaging for young adults, include realistic dialogue, and end with a hopeful message about taking action. Use descriptive language that appeals to the senses.'
    }
  ]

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
            <MessageSquare className="h-4 w-4 mr-2" />
            Prompt Crafting Sandbox
          </div>
          <h1 className="text-4xl font-bold">Master the Art of Prompt Engineering</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Learn to write effective prompts that get better results from AI. Compare your improved 
            prompts against the original and see your score improve in real-time.
          </p>
        </div>

        {/* Split View: Bad vs Improved Prompt */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Bad Prompt */}
          <Card>
            <CardHeader>
              <CardTitle className="text-red-600">❌ Original Prompt</CardTitle>
              <CardDescription>
                This is a vague, ineffective prompt that will likely produce generic results
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                value={originalPrompt}
                onChange={(e) => setOriginalPrompt(e.target.value)}
                placeholder="Enter a poor prompt to improve..."
                className="min-h-[120px] resize-none"
              />
              <div className="text-sm text-muted-foreground">
                <p className="font-medium mb-2">Why this prompt is ineffective:</p>
                <ul className="space-y-1">
                  <li>• No specific goal or purpose</li>
                  <li>• Missing context and constraints</li>
                  <li>• No output format specified</li>
                  <li>• Too broad and vague</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Improved Prompt */}
          <Card>
            <CardHeader>
              <CardTitle className="text-green-600">✅ Your Improved Prompt</CardTitle>
              <CardDescription>
                Make this prompt specific, clear, and actionable
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                value={improvedPrompt}
                onChange={(e) => setImprovedPrompt(e.target.value)}
                placeholder="Write your improved version here..."
                className="min-h-[120px] resize-none"
              />
              
              {/* Live Score */}
              <div className="text-center p-4 bg-muted rounded-lg">
                <div className="text-2xl font-bold text-primary mb-1">{score}</div>
                <div className="text-sm text-muted-foreground">Prompt Score</div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${score}%` }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Rubric Checklist */}
        <Card>
          <CardHeader>
            <CardTitle>Prompt Quality Rubric</CardTitle>
            <CardDescription>
              Check off each element as you incorporate it into your improved prompt
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(rubric).map(([key, checked]) => {
                const labels = {
                  goal: 'Clear Goal & Purpose',
                  constraints: 'Specific Constraints',
                  evidence: 'Evidence Requirements',
                  outputFormat: 'Output Format',
                  tone: 'Appropriate Tone'
                }
                
                const descriptions = {
                  goal: 'What do you want to achieve?',
                  constraints: 'What are the limitations or requirements?',
                  evidence: 'What sources or proof do you need?',
                  outputFormat: 'How should the response be structured?',
                  tone: 'What style or voice is appropriate?'
                }

                return (
                  <div key={key} className="flex items-start space-x-3 p-3 border rounded-lg">
                    <Checkbox
                      checked={checked}
                      onCheckedChange={() => handleRubricChange(key as keyof typeof rubric)}
                    />
                    <div>
                      <div className="font-medium text-sm">{labels[key as keyof typeof labels]}</div>
                      <div className="text-xs text-muted-foreground">
                        {descriptions[key as keyof typeof descriptions]}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Sample Prompts */}
        <Card>
          <CardHeader>
            <CardTitle>Sample Effective Prompts</CardTitle>
            <CardDescription>
              See examples of well-crafted prompts for different purposes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {samplePrompts.map((sample, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <h4 className="font-medium mb-2">{sample.title}</h4>
                  <p className="text-sm text-muted-foreground mb-3">{sample.prompt}</p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setImprovedPrompt(sample.prompt)}
                  >
                    Use as Template
                  </Button>
                </div>
              ))}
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
          
          <div className="flex space-x-3">
            {improvedPrompt.trim() && (
              <Button variant="outline" onClick={handleCopyPrompt} className="gap-2">
                <Copy className="h-4 w-4" />
                Copy Prompt
              </Button>
            )}
            
            {improvedPrompt.trim() && score > 0 && (
              <Button onClick={handleSaveDraft} className="gap-2">
                <CheckCircle className="h-4 w-4" />
                Save Draft
              </Button>
            )}
          </div>
        </div>

        {/* Tips */}
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-3 text-blue-800">💡 Pro Tips</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-700">
              <ul className="space-y-1">
                <li>• Start with the end goal in mind</li>
                <li>• Be specific about what you don't want</li>
                <li>• Include examples when possible</li>
              </ul>
              <ul className="space-y-1">
                <li>• Specify the audience and context</li>
                <li>• Ask for step-by-step explanations</li>
                <li>• Request multiple perspectives</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}
