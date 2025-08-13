"use client"

import Link from 'next/link'
import { useWorkshopStore } from '@/lib/store'
import { CheckCircle, Circle, BookOpen, Brain, Zap, GraduationCap } from 'lucide-react'
import { cn } from '@/lib/utils'

interface NavigationProps {
  currentSection: string
}

const navigationItems = [
  {
    id: 'landing',
    title: 'Workshop Overview',
    icon: BookOpen,
    href: '/',
  },
  {
    id: 'part-1',
    title: 'Mindset & Critical Thinking',
    icon: Brain,
    href: '/part-1',
  },
  {
    id: 'part-2',
    title: 'Teaching Students to Think with AI',
    icon: GraduationCap,
    href: '/part-2',
  },
  {
    id: 'part-3',
    title: 'Workflow Automation',
    icon: Zap,
    href: '/part-3',
  },
  {
    id: 'part-4',
    title: 'Wrap-up & Resources',
    icon: BookOpen,
    href: '/part-4',
  },
]

export function Navigation({ currentSection }: NavigationProps) {
  const { sections } = useWorkshopStore()

  return (
    <nav className="hidden lg:block w-64 min-h-screen border-r bg-muted/30 p-6">
      <div className="space-y-6">
        <div>
          <h2 className="text-lg font-semibold mb-4">Workshop Modules</h2>
          <div className="space-y-2">
            {navigationItems.map((item) => {
              const section = sections.find(s => s.id === item.id)
              const isActive = currentSection === item.id
              const isCompleted = section?.completed || false
              const Icon = item.icon

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={cn(
                    "flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span className="flex-1">{item.title}</span>
                  {isCompleted ? (
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  ) : (
                    <Circle className="h-4 w-4 text-muted-foreground" />
                  )}
                </Link>
              )
            })}
          </div>
        </div>

        <div className="pt-6 border-t">
          <h3 className="text-sm font-medium mb-3">Quick Actions</h3>
          <div className="space-y-2">
            <Link
              href="/resources"
              className="flex items-center space-x-2 px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors"
            >
              <BookOpen className="h-4 w-4" />
              <span>Resource Kit</span>
            </Link>
            <Link
              href="/admin"
              className="flex items-center space-x-2 px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors"
            >
              <Zap className="h-4 w-4" />
              <span>Admin Panel</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
