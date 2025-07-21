"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Heart, PawPrint, Utensils, Droplet, Sun } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { LanguageSwitcher } from "@/components/language-switcher"
import { ThemeToggle } from "@/components/theme-toggle"

interface HealthEvent {
  id: number
  date: string
  type: "checkup" | "vaccination" | "weight" | "symptom" | "medication" | "milestone"
  title: string
  description: string
  value?: string
  severity?: "low" | "medium" | "high"
  aiInsight?: string
}

export default function CatJourneyPage() {
  const { t } = useLanguage()

  const [healthEvents] = useState<HealthEvent[]>([
    {
      id: 1,
      date: "2024-01-20",
      type: "checkup",
      title: "Annual Health Checkup",
      description: "Complete physical examination with Dr. Chen. All vitals normal, excellent health status.",
      aiInsight: "Perfect health indicators! Continue current care routine.",
    },
    {
      id: 2,
      date: "2024-01-15",
      type: "weight",
      title: "Weight Check",
      description: "Monthly weight monitoring",
      value: "4.2 kg",
      aiInsight: "Weight stable and within healthy range for age and breed.",
    },
    {
      id: 3,
      date: "2024-01-10",
      type: "vaccination",
      title: "FVRCP Booster",
      description: "Annual FVRCP vaccination administered",
      aiInsight: "Vaccination schedule on track. Next due in 12 months.",
    },
    {
      id: 4,
      date: "2024-01-05",
      type: "symptom",
      title: "Mild Lethargy",
      description: "Noticed reduced activity for 2 days. Resolved after rest.",
      severity: "low",
      aiInsight: "Temporary stress response. Monitor for recurring patterns.",
    },
    {
      id: 5,
      date: "2023-12-20",
      type: "milestone",
      title: "2nd Birthday",
      description: "Whiskers turned 2 years old! Celebrating with healthy treats.",
      aiInsight: "Entering adult prime years. Perfect time for preventive care focus.",
    },
    {
      id: 6,
      date: "2023-12-15",
      type: "medication",
      title: "Flea Prevention",
      description: "Monthly flea and tick prevention treatment",
      aiInsight: "Preventive care excellent. Continue monthly schedule.",
    },
  ])

  const healthStats = {
    totalEvents: healthEvents.length,
    checkups: healthEvents.filter((e) => e.type === "checkup").length,
    vaccinations: healthEvents.filter((e) => e.type === "vaccination").length,
    symptoms: healthEvents.filter((e) => e.type === "symptom").length,
    healthScore: 9.2,
  }

  const getEventIcon = (type: string) => {
    switch (type) {
      case "checkup":
        return <Heart className="w-5 h-5 text-red-500" />
      case "vaccination":
        return <Calendar className="w-5 h-5 text-blue-500" />
      case "weight":
        return <Droplet className="w-5 h-5 text-green-500" />
      case "symptom":
        return <Sun className="w-5 h-5 text-orange-500" />
      case "medication":
        return <Utensils className="w-5 h-5 text-purple-500" />
      case "milestone":
        return <PawPrint className="w-5 h-5 text-pink-500" />
      default:
        return <Calendar className="w-5 h-5 text-slate-500" />
    }
  }

  const getEventColor = (type: string) => {
    switch (type) {
      case "checkup":
        return "border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20"
      case "vaccination":
        return "border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-900/20"
      case "weight":
        return "border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20"
      case "symptom":
        return "border-orange-200 bg-orange-50 dark:border-orange-800 dark:bg-orange-900/20"
      case "medication":
        return "border-purple-200 bg-purple-50 dark:border-purple-800 dark:bg-purple-900/20"
      case "milestone":
        return "border-pink-200 bg-pink-50 dark:border-pink-800 dark:bg-pink-900/20"
      default:
        return "border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/20"
    }
  }

  const dailyMetrics = [
    { icon: Utensils, label: "Food Intake", value: "80g / 100g", progress: 80 },
    { icon: Droplet, label: "Water Intake", value: "150ml / 200ml", progress: 75 },
    { icon: PawPrint, label: "Activity Level", value: "Moderate", progress: 60 },
    { icon: Sun, label: "Mood", value: "Happy", progress: 90 },
  ]

  const milestones = [
    { date: "2023-01-15", event: "Adopted from HK Shelter", icon: Heart },
    { date: "2023-02-01", event: "First Vet Check-up", icon: Calendar },
    { date: "2023-03-10", event: "Completed Basic Training", icon: PawPrint },
  ]

  return (
    <div className="flex min-h-screen w-full">
      <AppSidebar />
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <h1 className="text-xl font-semibold">Cat Life Journey</h1>
          <div className="ml-auto flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </header>
        <main className="flex flex-1 flex-col gap-8 p-4 md:p-8">
          <Card className="w-full max-w-3xl mx-auto">
            <CardHeader>
              <CardTitle>Add New Life Journey Entry</CardTitle>
              <CardDescription>Document significant moments in your cat's life.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="entry-title">Entry Title</Label>
                <Input id="entry-title" placeholder="e.g., First Vet Visit, New Favorite Toy" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="entry-date">Date</Label>
                <Input id="entry-date" type="date" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="entry-description">Description</Label>
                <Textarea id="entry-description" placeholder="Describe this moment..." rows={4} />
              </div>
              <Button className="w-full">Add Entry</Button>
            </CardContent>
          </Card>

          <section>
            <h2 className="text-2xl font-bold mb-4">Journey Timeline</h2>
            <div className="relative pl-8">
              <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gray-300 dark:bg-gray-700" />
              <div className="space-y-6">
                <div className="relative">
                  <div className="absolute -left-3 top-0 h-6 w-6 rounded-full bg-purple-600 flex items-center justify-center text-white text-xs font-bold">
                    🐾
                  </div>
                  <Card className="ml-4">
                    <CardHeader>
                      <CardTitle className="text-lg">Adopted into Forever Home</CardTitle>
                      <CardDescription>2023-11-01</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p>
                        Whiskers found her loving forever home with the Smith family. She quickly settled in and started
                        exploring her new surroundings.
                      </p>
                    </CardContent>
                  </Card>
                </div>

                <div className="relative">
                  <div className="absolute -left-3 top-0 h-6 w-6 rounded-full bg-purple-600 flex items-center justify-center text-white text-xs font-bold">
                    🐾
                  </div>
                  <Card className="ml-4">
                    <CardHeader>
                      <CardTitle className="text-lg">First Birthday Celebration</CardTitle>
                      <CardDescription>2024-01-20</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p>
                        Celebrated Whiskers' first birthday with a special cat-friendly cake and new toys. She loved
                        chasing the laser pointer!
                      </p>
                    </CardContent>
                  </Card>
                </div>

                <div className="relative">
                  <div className="absolute -left-3 top-0 h-6 w-6 rounded-full bg-purple-600 flex items-center justify-center text-white text-xs font-bold">
                    🐾
                  </div>
                  <Card className="ml-4">
                    <CardHeader>
                      <CardTitle className="text-lg">Conquered the Tallest Cat Tree</CardTitle>
                      <CardDescription>2024-03-15</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p>
                        After weeks of trying, Whiskers finally made it to the very top of the new cat tree. She's now
                        the queen of the living room!
                      </p>
                    </CardContent>
                  </Card>
                </div>

                {healthEvents.map((event, index) => (
                  <div key={event.id} className="relative flex gap-6">
                    {/* Timeline dot */}
                    <div className="relative z-10 w-16 h-16 rounded-2xl bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 flex items-center justify-center shadow-lg">
                      {getEventIcon(event.type)}
                    </div>

                    {/* Event content */}
                    <div className={`flex-1 rounded-2xl border-2 p-6 ${getEventColor(event.type)}`}>
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-slate-800 dark:text-white text-lg">{event.title}</h3>
                          <p className="text-sm text-slate-600 dark:text-slate-400 flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            {event.date}
                            {event.value && (
                              <>
                                <span>•</span>
                                <span className="font-medium">{event.value}</span>
                              </>
                            )}
                          </p>
                        </div>
                      </div>

                      <p className="text-slate-700 dark:text-slate-300 mb-4 leading-relaxed">{event.description}</p>

                      {event.aiInsight && (
                        <div className="bg-white/60 dark:bg-slate-800/60 rounded-xl p-4 border border-blue-200 dark:border-blue-800">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 cat-gradient-blue rounded-lg flex items-center justify-center">
                              <span className="text-white text-sm">🤖</span>
                            </div>
                            <div>
                              <h4 className="text-sm font-medium text-slate-800 dark:text-white mb-1">
                                AI Health Insight
                              </h4>
                              <p className="text-sm text-slate-600 dark:text-slate-400">{event.aiInsight}</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
        <footer className="border-t bg-background p-4 text-center text-sm text-gray-500 md:p-6">
          <p>© 2024 CatLife Community. All rights reserved.</p>
        </footer>
      </SidebarInset>
    </div>
  )
}
