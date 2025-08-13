"use client"

import { useEffect } from 'react'
import { useWorkshopStore } from '@/lib/store'
import { Layout } from '@/components/layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Logo } from '@/components/logo'
import { Download, FileText, CheckCircle, Zap, BookOpen, ExternalLink, Package } from 'lucide-react'
import Link from 'next/link'

export default function ResourcesPage() {
  const { setCurrentSection } = useWorkshopStore()

  useEffect(() => {
    setCurrentSection('resources')
  }, [setCurrentSection])

  const resources = [
    {
      title: 'Prompt Design Checklist',
      description: 'Comprehensive checklist for creating effective AI prompts that get better results',
      icon: FileText,
      type: 'PDF',
      size: '2.3 MB',
      category: 'Prompting'
    },
    {
      title: 'AI Fact-Checking Guide',
      description: 'Step-by-step guide using CRAAP methodology for verifying AI responses',
      icon: CheckCircle,
      type: 'PDF',
      size: '1.8 MB',
      category: 'Fact-Checking'
    },
    {
      title: 'Workflow Templates',
      description: 'Ready-to-use workflow specifications for common teaching tasks',
      icon: Zap,
      type: 'JSON',
      size: '156 KB',
      category: 'Automation'
    },
    {
      title: 'Critical Thinking Framework',
      description: 'Framework for developing AI-critical thinking skills in students',
      icon: BookOpen,
      type: 'PDF',
      size: '1.2 MB',
      category: 'Mindset'
    },
    {
      title: 'Time Reallocation Planner',
      description: 'Template for identifying automation opportunities and planning high-impact activities',
      icon: Zap,
      type: 'Excel',
      size: '89 KB',
      category: 'Planning'
    },
    {
      title: 'AI Teaching Best Practices',
      description: 'Collection of best practices for integrating AI into educational settings',
      icon: BookOpen,
      type: 'PDF',
      size: '3.1 MB',
      category: 'Guidelines'
    }
  ]

  const quickStartPack = {
    title: 'Quick Start Pack',
    description: 'All essential resources compiled into one convenient package',
    icon: Package,
    type: 'ZIP',
    size: '8.7 MB',
    includes: [
      'All individual resources above',
      'Workshop completion certificate template',
      'Implementation roadmap',
      'Student handouts and worksheets',
      'Faculty discussion guide'
    ]
  }

  const externalResources = [
    {
      title: 'AI in Education Research',
      description: 'Latest research on AI integration in educational settings',
      url: 'https://scholar.google.com/scholar?q=AI+in+education',
      category: 'Research'
    },
    {
      title: 'Prompt Engineering Guide',
      description: 'Comprehensive guide to writing effective AI prompts',
      url: 'https://www.promptingguide.ai',
      category: 'Tutorials'
    },
    {
      title: 'CRAAP Test Resources',
      description: 'Official CRAAP test resources and examples',
      url: 'https://library.csuchico.edu/sites/default/files/about/craap-test.pdf',
      category: 'Fact-Checking'
    },
    {
      title: 'Workflow Automation Tools',
      description: 'Tools and platforms for building educational workflows',
      url: 'https://zapier.com/education',
      category: 'Tools'
    }
  ]

  const handleDownload = (resource: any) => {
    // In a real app, this would trigger an actual download
    // For now, we'll simulate it
    alert(`Downloading ${resource.title}...`)
  }

  const handleDownloadPack = () => {
    alert('Downloading Quick Start Pack...')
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
            <Download className="h-4 w-4 mr-2" />
            Resource Kit
          </div>
          <h1 className="text-4xl font-bold">Your AI Teaching Toolkit</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Download these resources to support your AI-enhanced teaching practice. 
            All materials are designed to help you implement what you've learned in the workshop.
          </p>
        </div>

        {/* Quick Start Pack */}
        <Card className="bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Package className="h-6 w-6 text-primary" />
              <span>{quickStartPack.title}</span>
            </CardTitle>
            <CardDescription>{quickStartPack.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <quickStartPack.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium">{quickStartPack.type} • {quickStartPack.size}</div>
                    <div className="text-sm text-muted-foreground">Complete package</div>
                  </div>
                </div>
                
                <Button onClick={handleDownloadPack} className="w-full gap-2" size="lg">
                  <Download className="h-5 w-5" />
                  Download Complete Pack
                </Button>
              </div>
              
              <div>
                <h4 className="font-medium mb-3">What's Included:</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {quickStartPack.includes.map((item, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Individual Resources */}
        <Card>
          <CardHeader>
            <CardTitle>Individual Resources</CardTitle>
            <CardDescription>
              Download specific resources based on your needs
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {resources.map((resource, index) => (
                <Card key={index} className="p-4 hover:bg-muted/50 transition-colors">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <resource.icon className="h-5 w-5 text-primary" />
                      </div>
                      <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full">
                        {resource.category}
                      </span>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-sm mb-1">{resource.title}</h4>
                      <p className="text-xs text-muted-foreground mb-2">{resource.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">
                          {resource.type} • {resource.size}
                        </span>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-xs"
                          onClick={() => handleDownload(resource)}
                        >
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

        {/* External Resources */}
        <Card>
          <CardHeader>
            <CardTitle>External Resources</CardTitle>
            <CardDescription>
              Additional resources and tools to expand your AI teaching knowledge
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              {externalResources.map((resource, index) => (
                <Card key={index} className="p-4 hover:bg-muted/50 transition-colors">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-sm">{resource.title}</h4>
                      <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
                        {resource.category}
                      </span>
                    </div>
                    
                    <p className="text-xs text-muted-foreground">{resource.description}</p>
                    
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-xs text-primary hover:underline"
                    >
                      Visit Resource
                      <ExternalLink className="h-3 w-3 ml-1" />
                    </a>
                  </div>
                </Card>
              ))}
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
                  <li>• Start with one concept at a time</li>
                  <li>• Practice with low-stakes assignments first</li>
                  <li>• Involve students in the learning process</li>
                  <li>• Document your experiences and results</li>
                </ul>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold">Best Practices</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Always model critical AI engagement</li>
                  <li>• Set clear expectations for AI use</li>
                  <li>• Encourage verification and fact-checking</li>
                  <li>• Focus on learning outcomes, not just efficiency</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-center pt-8">
          <Link href="/">
            <Button variant="outline">
              ← Back to Workshop
            </Button>
          </Link>
        </div>
      </div>
    </Layout>
  )
}
