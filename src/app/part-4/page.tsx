"use client"

import { useEffect, useState } from 'react'
import { useWorkshopStore } from '@/lib/store'
import { Layout } from '@/components/layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Logo } from '@/components/logo'
import { BookOpen, Download, CheckCircle, Award, ArrowLeft, ExternalLink, FileText, Users, Zap } from 'lucide-react'
import Link from 'next/link'

export default function Part4Page() {
  const { setCurrentSection, completeSection, sections } = useWorkshopStore()
  const [checklistItems, setChecklistItems] = useState({
    'Understand metacognitive laziness': false,
    'Practice critical thinking with AI': false,
    'Master prompt engineering': false,
    'Learn fact-checking strategies': false,
    'Design workflow automation': false,
    'Build personal AI toolkit': false
  })
  const [showCertificate, setShowCertificate] = useState(false)

  useEffect(() => {
    setCurrentSection('part-4')
  }, [setCurrentSection])

  const handleChecklistChange = (item: string) => {
    setChecklistItems(prev => ({
      ...prev,
      [item]: !prev[item]
    }))
  }

  const handleComplete = () => {
    completeSection('part-4')
    setShowCertificate(true)
  }

  const completedCount = Object.values(checklistItems).filter(Boolean).length
  const totalItems = Object.keys(checklistItems).length
  const completionPercentage = Math.round((completedCount / totalItems) * 100)

  const resources = [
    {
      title: 'Prompt Design Checklist',
      description: 'Comprehensive checklist for creating effective AI prompts',
      icon: FileText,
      type: 'PDF',
      size: '2.3 MB'
    },
    {
      title: 'AI Fact-Checking Guide',
      description: 'Step-by-step guide using CRAAP methodology',
      icon: CheckCircle,
      type: 'PDF',
      size: '1.8 MB'
    },
    {
      title: 'Workflow Templates',
      description: 'Ready-to-use workflow specifications',
      icon: Zap,
      type: 'JSON',
      size: '156 KB'
    },
    {
      title: 'Quick Start Pack',
      description: 'All resources compiled into one package',
      icon: Download,
      type: 'ZIP',
      size: '4.1 MB'
    }
  ]

  const toolLinks = [
    {
      name: 'ChatGPT',
      description: 'AI conversation and content generation',
      url: 'https://chat.openai.com',
      category: 'Conversation'
    },
    {
      name: 'Claude',
      description: 'Anthropic\'s AI assistant for analysis',
      url: 'https://claude.ai',
      category: 'Analysis'
    },
    {
      name: 'Perplexity',
      description: 'AI-powered research and fact-checking',
      url: 'https://perplexity.ai',
      category: 'Research'
    },
    {
      name: 'Notion AI',
      description: 'AI-enhanced note-taking and organization',
      url: 'https://notion.so',
      category: 'Productivity'
    },
    {
      name: 'Canva AI',
      description: 'AI-powered design and presentation tools',
      url: 'https://canva.com',
      category: 'Design'
    },
    {
      name: 'Grammarly',
      description: 'AI writing assistant and grammar checker',
      url: 'https://grammarly.com',
      category: 'Writing'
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
            <BookOpen className="h-4 w-4 mr-2" />
            Part 4: Wrap-up & Resources
          </div>
          <h1 className="text-4xl font-bold">Your AI Teaching Journey</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Congratulations on completing the workshop! Let's review what you've learned 
            and equip you with resources to continue your AI-enhanced teaching practice.
          </p>
        </div>

        {/* Workshop Completion Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Award className="h-5 w-5 text-yellow-500" />
              <span>Workshop Progress</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-3">Module Completion</h4>
                <div className="space-y-2">
                  {sections.map((section) => (
                    <div key={section.id} className="flex items-center space-x-3">
                      {section.completed ? (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      ) : (
                        <div className="w-4 h-4 border-2 border-muted rounded-full" />
                      )}
                      <span className="text-sm">{section.title}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="font-medium mb-3">Overall Progress</h4>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">
                    {sections.filter(s => s.completed).length}/{sections.length}
                  </div>
                  <div className="text-sm text-muted-foreground">Modules Completed</div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(sections.filter(s => s.completed).length / sections.length) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Learning Checklist */}
        <Card>
          <CardHeader>
            <CardTitle>Learning Checklist</CardTitle>
            <CardDescription>
              Review and check off the key concepts you've mastered
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(checklistItems).map(([item, checked]) => (
                <div key={item} className="flex items-start space-x-3 p-3 border rounded-lg">
                  <Checkbox
                    checked={checked}
                    onCheckedChange={() => handleChecklistChange(item)}
                  />
                  <span className="text-sm">{item}</span>
                </div>
              ))}
              
              <div className="text-center p-4 bg-muted rounded-lg">
                <div className="text-2xl font-bold text-primary mb-1">{completionPercentage}%</div>
                <div className="text-sm text-muted-foreground">Checklist Complete</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Resource Kit */}
        <Card>
          <CardHeader>
            <CardTitle>Resource Kit</CardTitle>
            <CardDescription>
              Download these resources to support your AI-enhanced teaching practice
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              {resources.map((resource, index) => (
                <Card key={index} className="p-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <resource.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{resource.title}</h4>
                      <p className="text-xs text-muted-foreground mb-2">{resource.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">
                          {resource.type} • {resource.size}
                        </span>
                        <Button variant="outline" size="sm" className="text-xs">
                          <Download className="h-3 w-3 mr-1" />
                          Download
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Tool Recommendations */}
        <Card>
          <CardHeader>
            <CardTitle>Recommended AI Tools</CardTitle>
            <CardDescription>
              Explore these AI tools to enhance your teaching practice
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {toolLinks.map((tool, index) => (
                <Card key={index} className="p-4 hover:bg-muted/50 transition-colors">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-sm">{tool.name}</h4>
                      <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full">
                        {tool.category}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">{tool.description}</p>
                    <a
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-xs text-primary hover:underline"
                    >
                      Visit Tool
                      <ExternalLink className="h-3 w-3 ml-1" />
                    </a>
                  </div>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card>
          <CardHeader>
            <CardTitle>What's Next?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center space-y-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <h4 className="font-semibold">Practice</h4>
                <p className="text-sm text-muted-foreground">
                  Apply these concepts in your next class or assignment
                </p>
              </div>
              
              <div className="text-center space-y-3">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto">
                  <BookOpen className="h-6 w-6 text-green-600" />
                </div>
                <h4 className="font-semibold">Learn More</h4>
                <p className="text-sm text-muted-foreground">
                  Explore advanced AI teaching strategies and research
                </p>
              </div>
              
              <div className="text-center space-y-3">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto">
                  <Zap className="h-6 w-6 text-purple-600" />
                </div>
                <h4 className="font-semibold">Share</h4>
                <p className="text-sm text-muted-foreground">
                  Share your experiences with colleagues and students
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Completion Certificate */}
        {showCertificate && (
          <Card className="bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
            <CardContent className="pt-6 text-center">
              <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Workshop Complete!</h3>
              <p className="text-muted-foreground mb-4">
                Congratulations on completing the AI Workshop. You're now equipped with the knowledge 
                and tools to enhance your teaching with AI while maintaining critical thinking skills.
              </p>
              <Button variant="outline" className="gap-2">
                <Download className="h-4 w-4" />
                Download Certificate
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Action Buttons */}
        <div className="flex justify-between items-center pt-8">
          <Link href="/part-3">
            <Button variant="outline" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Part 3
            </Button>
          </Link>
          
          <Button onClick={handleComplete} className="gap-2">
            Complete Workshop
            <CheckCircle className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Layout>
  )
}
