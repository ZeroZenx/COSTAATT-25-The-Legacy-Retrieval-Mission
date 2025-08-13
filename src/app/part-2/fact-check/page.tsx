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
import { Search, Copy, ArrowRight, ArrowLeft, Download, AlertTriangle, CheckCircle, Clock, Globe } from 'lucide-react'
import Link from 'next/link'

export default function FactCheckPage() {
  const { setCurrentSection } = useWorkshopStore()
  const [aiResponse, setAiResponse] = useState('')
  const [citations, setCitations] = useState([
    { title: '', sourceType: 'scholarly', year: '', url: '' },
    { title: '', sourceType: 'scholarly', year: '', url: '' }
  ])
  const [craapScore, setCraapScore] = useState({
    currency: false,
    relevance: false,
    authority: false,
    accuracy: false,
    purpose: false
  })
  const [evidenceStrength, setEvidenceStrength] = useState(0)

  useEffect(() => {
    setCurrentSection('part-2')
  }, [setCurrentSection])

  useEffect(() => {
    // Calculate evidence strength based on CRAAP criteria
    const checkedCount = Object.values(craapScore).filter(Boolean).length
    const newScore = Math.round((checkedCount / 5) * 100)
    setEvidenceStrength(newScore)
  }, [craapScore])

  const handleCitationChange = (index: number, field: string, value: string) => {
    const newCitations = [...citations]
    newCitations[index] = { ...newCitations[index], [field]: value }
    setCitations(newCitations)
  }

  const handleCraapChange = (criterion: string) => {
    setCraapScore(prev => ({
      ...prev,
      [criterion]: !prev[criterion as keyof typeof craapScore]
    }))
  }

  const generateReflection = () => {
    const reflection = `## AI Response Analysis

**AI Response:**
${aiResponse}

**Evidence Strength Score: ${evidenceStrength}%**

**CRAAP Evaluation:**
- Currency: ${craapScore.currency ? '✅' : '❌'} - Is the information current and up-to-date?
- Relevance: ${craapScore.relevance ? '✅' : '❌'} - Does the information relate to your topic?
- Authority: ${craapScore.authority ? '✅' : '❌'} - Who is the author and what are their credentials?
- Accuracy: ${craapScore.accuracy ? '✅' : '❌'} - Is the information reliable and correct?
- Purpose: ${craapScore.purpose ? '✅' : '❌'} - What is the purpose of the information?

**Citations:**
${citations.map((citation, index) => 
  `${index + 1}. ${citation.title} (${citation.sourceType}, ${citation.year}) - ${citation.url}`
).join('\n')}

**Recommendation:**
${evidenceStrength >= 80 ? 'This AI response appears well-supported and reliable.' : 
  evidenceStrength >= 60 ? 'This AI response has moderate support but should be verified further.' :
  'This AI response lacks sufficient evidence and should not be trusted without additional verification.'}

**Next Steps:**
- Verify claims with additional sources
- Check for conflicting information
- Consider the context and limitations of AI-generated content`
    
    return reflection
  }

  const handleExport = () => {
    const reflection = generateReflection()
    const blob = new Blob([reflection], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'ai-fact-check-analysis.md'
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
            <Search className="h-4 w-4 mr-2" />
            AI Confidence Check Simulator
          </div>
          <h1 className="text-4xl font-bold">Practice Fact-Checking AI Responses</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Use the CRAAP methodology to evaluate AI-generated information and build 
            critical verification skills for yourself and your students.
          </p>
        </div>

        {/* AI Response Input */}
        <Card>
          <CardHeader>
            <CardTitle>AI Response to Verify</CardTitle>
            <CardDescription>
              Paste an AI response that you want to fact-check
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              value={aiResponse}
              onChange={(e) => setAiResponse(e.target.value)}
              placeholder="Paste the AI response you want to verify here..."
              className="min-h-[120px] resize-none"
            />
            <div className="mt-2 text-sm text-muted-foreground">
              {aiResponse.length} characters
            </div>
          </CardContent>
        </Card>

        {/* Citation Verification */}
        <Card>
          <CardHeader>
            <CardTitle>Citation Verification</CardTitle>
            <CardDescription>
              Check the sources that support the AI's claims
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {citations.map((citation, index) => (
                <div key={index} className="border rounded-lg p-4 space-y-3">
                  <h4 className="font-medium">Citation {index + 1}</h4>
                  <div className="grid md:grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm font-medium">Title</label>
                      <Input
                        value={citation.title}
                        onChange={(e) => handleCitationChange(index, 'title', e.target.value)}
                        placeholder="Article or source title"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Source Type</label>
                      <select
                        value={citation.sourceType}
                        onChange={(e) => handleCitationChange(index, 'sourceType', e.target.value)}
                        className="w-full px-3 py-2 border rounded-md text-sm"
                      >
                        <option value="scholarly">Scholarly/Peer-reviewed</option>
                        <option value="news">News/Media</option>
                        <option value="government">Government/Institutional</option>
                        <option value="blog">Blog/Personal</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Year</label>
                      <Input
                        value={citation.year}
                        onChange={(e) => handleCitationChange(index, 'year', e.target.value)}
                        placeholder="Publication year"
                        type="number"
                        min="1900"
                        max="2024"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">URL</label>
                      <Input
                        value={citation.url}
                        onChange={(e) => handleCitationChange(index, 'url', e.target.value)}
                        placeholder="https://..."
                        type="url"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* CRAAP Checklist */}
        <Card>
          <CardHeader>
            <CardTitle>CRAAP Evaluation Criteria</CardTitle>
            <CardDescription>
              Check each criterion to evaluate the evidence strength
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(craapScore).map(([criterion, checked]) => {
                const labels = {
                  currency: 'Currency',
                  relevance: 'Relevance',
                  authority: 'Authority',
                  accuracy: 'Accuracy',
                  purpose: 'Purpose'
                }
                
                const descriptions = {
                  currency: 'Is the information current and up-to-date?',
                  relevance: 'Does the information relate to your topic?',
                  authority: 'Who is the author and what are their credentials?',
                  accuracy: 'Is the information reliable and correct?',
                  purpose: 'What is the purpose of the information?'
                }

                return (
                  <div key={criterion} className="flex items-start space-x-3 p-3 border rounded-lg">
                    <Checkbox
                      checked={checked}
                      onCheckedChange={() => handleCraapChange(criterion)}
                    />
                    <div>
                      <div className="font-medium text-sm">{labels[criterion as keyof typeof labels]}</div>
                      <div className="text-xs text-muted-foreground">
                        {descriptions[criterion as keyof typeof descriptions]}
                      </div>
                    </div>
                  </div>
                )
              })}
              
              {/* Evidence Strength Score */}
              <div className="text-center p-4 bg-muted rounded-lg">
                <div className="text-2xl font-bold text-primary mb-1">{evidenceStrength}%</div>
                <div className="text-sm text-muted-foreground">Evidence Strength Score</div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${
                      evidenceStrength >= 80 ? 'bg-green-500' :
                      evidenceStrength >= 60 ? 'bg-yellow-500' :
                      'bg-red-500'
                    }`}
                    style={{ width: `${evidenceStrength}%` }}
                  />
                </div>
                <div className="text-xs text-muted-foreground mt-2">
                  {evidenceStrength >= 80 ? 'Strong evidence' : 
                   evidenceStrength >= 60 ? 'Moderate evidence' : 
                   'Weak evidence'}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CRAAP Explanation */}
        <Card>
          <CardHeader>
            <CardTitle>Understanding CRAAP</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Clock className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold">Currency</h4>
                    <p className="text-sm text-muted-foreground">
                      When was the information published or updated? Is it current enough for your topic?
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold">Relevance</h4>
                    <p className="text-sm text-muted-foreground">
                      Does the information relate to your research question or topic?
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <Globe className="h-5 w-5 text-purple-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold">Authority</h4>
                    <p className="text-sm text-muted-foreground">
                      Who is the author? What are their credentials and expertise?
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold">Accuracy</h4>
                    <p className="text-sm text-muted-foreground">
                      Is the information reliable, truthful, and correct? Can you verify it elsewhere?
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="h-5 w-5 text-orange-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold">Purpose</h4>
                    <p className="text-sm text-muted-foreground">
                      Why was this information created? Is it to inform, persuade, sell, or entertain?
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Export and Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Generate Analysis Report</CardTitle>
            <CardDescription>
              Create a comprehensive fact-checking report for your records
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-muted rounded-lg">
              <h4 className="font-medium mb-2">Report Summary</h4>
              <p className="text-sm text-muted-foreground">
                Your analysis will include the AI response, CRAAP evaluation, citation details, 
                evidence strength score, and recommendations for further verification.
              </p>
            </div>
            
            <div className="flex space-x-3">
              <Button onClick={handleExport} className="gap-2">
                <Download className="h-4 w-4" />
                Export Markdown Report
              </Button>
              <Button variant="outline" className="gap-2">
                <Copy className="h-4 w-4" />
                Copy to Clipboard
              </Button>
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
          
          <Link href="/part-2/free-time">
            <Button className="gap-2">
              Next: Time Reallocation Planner
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </Layout>
  )
}
