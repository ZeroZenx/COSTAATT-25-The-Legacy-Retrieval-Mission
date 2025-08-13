"use client"

import { useEffect } from 'react'
import { useWorkshopStore } from '@/lib/store'
import { Layout } from '@/components/layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Logo } from '@/components/logo'
import { GraduationCap, MessageSquare, Search, Clock, ArrowRight, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function Part2Page() {
  const { setCurrentSection } = useWorkshopStore()

  useEffect(() => {
    setCurrentSection('part-2')
  }, [setCurrentSection])

  const modules = [
    {
      id: 'prompting',
      title: 'Prompt Crafting Sandbox',
      description: 'Learn to write effective prompts that get better results from AI',
      icon: MessageSquare,
      href: '/part-2/prompting',
      features: [
        'Split-view prompt comparison',
        'Interactive rubric checklist',
        'Live prompt scoring (0-100)',
        'Export improved prompts'
      ]
    },
    {
      id: 'fact-check',
      title: 'AI Confidence Check Simulator',
      description: 'Practice fact-checking AI responses using the CRAAP methodology',
      icon: Search,
      href: '/part-2/fact-check',
      features: [
        'AI response input area',
        'Citation verification tools',
        'CRAAP checklist scoring',
        'Markdown summary export'
      ]
    },
    {
      id: 'free-time',
      title: 'Time Reallocation Planner',
      description: 'Identify low-stakes tasks to automate and reallocate time to high-impact activities',
      icon: Clock,
      href: '/part-2/free-time',
      features: [
        'Low-stakes task identification',
        'Time savings calculator',
        'Activity reallocation planner',
        'Calendar export (.ics)'
      ]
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
            <GraduationCap className="h-4 w-4 mr-2" />
            Part 2: Teaching Students to Think with AI
          </div>
          <h1 className="text-4xl font-bold">Empowering Student AI Literacy</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Move beyond basic AI usage to develop critical thinking skills that help students 
            use AI as a thinking partner rather than a replacement for their own reasoning.
          </p>
        </div>

        {/* Module Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Learning Objectives</CardTitle>
            <CardDescription>
              By the end of Part 2, you'll be able to:
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="font-semibold">For Your Teaching</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Design prompts that encourage critical thinking</li>
                  <li>• Teach students to verify AI information</li>
                  <li>• Create time-saving workflows for routine tasks</li>
                  <li>• Model responsible AI usage</li>
                </ul>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold">For Student Learning</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Develop AI literacy and critical evaluation skills</li>
                  <li>• Learn to use AI as a research assistant</li>
                  <li>• Build fact-checking and verification habits</li>
                  <li>• Understand AI limitations and biases</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Module Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {modules.map((module) => (
            <Card key={module.id} className="flex flex-col">
              <CardHeader>
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <module.icon className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{module.title}</CardTitle>
                </div>
                <CardDescription>{module.description}</CardDescription>
              </CardHeader>
              
              <CardContent className="flex-1 space-y-4">
                <div className="space-y-2">
                  <h4 className="font-medium text-sm">Key Features:</h4>
                  <ul className="space-y-1 text-xs text-muted-foreground">
                    {module.features.map((feature, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <Link href={module.href} className="block">
                  <Button className="w-full gap-2">
                    Start Module
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Teaching Philosophy */}
        <Card>
          <CardHeader>
            <CardTitle>Our Teaching Philosophy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              We believe AI should enhance human intelligence, not replace it. The goal is to teach 
              students to use AI as a powerful thinking partner while maintaining their critical 
              faculties and developing stronger reasoning skills.
            </p>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <h4 className="font-semibold mb-2">🤝 Partnership</h4>
                <p className="text-sm text-muted-foreground">
                  AI as collaborator, not competitor
                </p>
              </div>
              
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <h4 className="font-semibold mb-2">🧠 Enhancement</h4>
                <p className="text-sm text-muted-foreground">
                  Amplify human capabilities
                </p>
              </div>
              
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <h4 className="font-semibold mb-2">🎯 Purpose</h4>
                <p className="text-sm text-muted-foreground">
                  Focus on meaningful learning
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between items-center pt-8">
          <Link href="/part-1">
            <Button variant="outline" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Part 1: Mindset & Critical Thinking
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
