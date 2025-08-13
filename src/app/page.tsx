"use client"

import { useEffect } from 'react'
import { useWorkshopStore } from '@/lib/store'
import { Layout } from '@/components/layout'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Logo } from '@/components/logo'
import { ArrowRight, Clock, Target, Users, BookOpen, Zap, Brain, GraduationCap } from 'lucide-react'
import Link from 'next/link'

export default function LandingPage() {
  const { setCurrentSection } = useWorkshopStore()

  useEffect(() => {
    setCurrentSection('landing')
  }, [setCurrentSection])

  const features = [
    {
      icon: Brain,
      title: 'Critical Thinking',
      description: 'Develop metacognitive awareness and learn to question AI outputs'
    },
    {
      icon: GraduationCap,
      title: 'Student Empowerment',
      description: 'Teach students to use AI as a thinking partner, not a replacement'
    },
    {
      icon: Zap,
      title: 'Workflow Automation',
      description: 'Transform chaos into click with intelligent automation workflows'
    },
    {
      icon: BookOpen,
      title: 'Practical Resources',
      description: 'Access ready-to-use prompts, checklists, and workflow templates'
    }
  ]

  const goals = [
    'Understand the psychology behind AI acceptance vs. critical engagement',
    'Master prompt engineering for educational contexts',
    'Learn to fact-check AI responses using CRAAP methodology',
    'Design time-saving workflows that enhance student learning',
    'Build a personal toolkit of AI-enhanced teaching strategies'
  ]

  return (
    <Layout>
      <div className="space-y-12">
        {/* Hero Section */}
        <div className="text-center space-y-6">
          {/* COSTAATT Logo */}
          <div className="flex justify-center mb-4">
            <Logo size="lg" />
          </div>
          
          <div className="inline-flex items-center px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
            <Clock className="h-4 w-4 mr-2" />
            Duration: 3-4 hours
          </div>
          
          <h1 className="text-4xl lg:text-6xl font-bold tracking-tight">
            Teaching & Learning with AI
          </h1>
          <p className="text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto">
            From Critical Thinking to Workflow Automation
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/part-1">
              <Button size="lg" className="gap-2">
                Start Workshop
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Button variant="outline" size="lg">
              Preview Resources
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="p-6 text-center space-y-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>

        {/* Workshop Goals */}
        <Card className="p-8">
          <div className="flex items-center space-x-3 mb-6">
            <Target className="h-6 w-6 text-primary" />
            <h2 className="text-2xl font-semibold">Workshop Goals</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {goals.map((goal, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                <p className="text-muted-foreground">{goal}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* What You'll Learn */}
        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-4">What You'll Learn</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li>• The psychology of AI acceptance and critical thinking</li>
              <li>• Prompt engineering principles for education</li>
              <li>• Fact-checking strategies for AI responses</li>
              <li>• Time-saving workflow automation techniques</li>
              <li>• Building your personal AI teaching toolkit</li>
            </ul>
          </Card>
          
          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-4">Who This Is For</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li>• Faculty and educators at all levels</li>
              <li>• Instructional designers and curriculum developers</li>
              <li>• Anyone interested in AI-enhanced teaching</li>
              <li>• Educators looking to save time while improving outcomes</li>
            </ul>
          </Card>
        </div>

        {/* CTA Section */}
        <Card className="p-8 text-center bg-primary/5 border-primary/20">
          <h2 className="text-2xl font-semibold mb-4">Ready to Transform Your Teaching?</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Join thousands of educators who are already using AI to enhance their teaching 
            while developing critical thinking skills in their students.
          </p>
          <Link href="/part-1">
            <Button size="lg" className="gap-2">
              Begin Your AI Teaching Journey
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </Card>

        {/* Footer with COSTAATT Branding */}
        <div className="text-center space-y-4 pt-8 border-t">
          <Logo size="md" />
          <p className="text-sm text-muted-foreground">
            Empowering educators through innovative AI-enhanced teaching methodologies
          </p>
          <p className="text-xs text-muted-foreground">
            © 2024 COSTAATT. All rights reserved.
          </p>
        </div>
      </div>
    </Layout>
  )
}
