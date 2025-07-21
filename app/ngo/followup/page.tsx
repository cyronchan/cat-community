"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useLanguage } from "@/contexts/language-context"
import { Calendar, Star, Clock, CheckCircle, AlertCircle } from "lucide-react"
import Link from "next/link"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger, SidebarInset } from "@/components/ui/sidebar"
import { NgoSidebar } from "@/components/ngo-sidebar"
import { LanguageSwitcher } from "@/components/language-switcher"
import { ThemeToggle } from "@/components/theme-toggle"

export default function FollowupTrackingPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")
  const { t } = useLanguage()

  // Mock data
  const stats = {
    totalAdoptions: 156,
    pendingFollowups: 23,
    averageHappiness: 4.6,
    responseRate: 87,
  }

  const followups = [
    {
      id: 1,
      catName: "Luna",
      catPhoto: "/placeholder.svg?height=60&width=60",
      adopterName: "Sarah Chen",
      adoptionDate: "2024-01-15",
      nextFollowup: "2024-02-15",
      followupType: "1 Month Check-in",
      status: "Due",
      lastContact: "2024-01-20",
      happinessScore: null,
    },
    {
      id: 2,
      catName: "Shadow",
      catPhoto: "/placeholder.svg?height=60&width=60",
      adopterName: "Michael Wong",
      adoptionDate: "2023-12-10",
      nextFollowup: "2024-01-10",
      followupType: "1 Month Check-in",
      status: "Overdue",
      lastContact: "2023-12-15",
      happinessScore: 5,
    },
    {
      id: 3,
      catName: "Whiskers",
      catPhoto: "/placeholder.svg?height=60&width=60",
      adopterName: "Emily Liu",
      adoptionDate: "2023-11-20",
      nextFollowup: "2024-02-20",
      followupType: "3 Month Check-in",
      status: "Scheduled",
      lastContact: "2024-01-18",
      happinessScore: 4,
    },
    {
      id: 4,
      catName: "Mittens",
      catPhoto: "/placeholder.svg?height=60&width=60",
      adopterName: "David Kim",
      adoptionDate: "2023-10-05",
      nextFollowup: "2024-01-25",
      followupType: "3 Month Check-in",
      status: "Completed",
      lastContact: "2024-01-25",
      happinessScore: 5,
    },
  ]

  const successStories = [
    {
      id: 1,
      catName: "Bella",
      title: "From Scared Kitten to Confident Cat",
      excerpt: "Bella has transformed from a shy rescue kitten into a confident, playful cat who loves her new family.",
      views: 245,
      likes: 18,
      featured: true,
    },
    {
      id: 2,
      catName: "Max",
      title: "Senior Cat Finds Perfect Retirement Home",
      excerpt: "At 12 years old, Max found the perfect quiet home where he can enjoy his golden years in comfort.",
      views: 189,
      likes: 24,
      featured: false,
    },
  ]

  const recentUpdates = [
    {
      id: 1,
      type: "photo",
      catName: "Luna",
      adopterName: "Sarah Chen",
      message: "Shared new photos of Luna playing with her favorite toy",
      timestamp: "2 hours ago",
    },
    {
      id: 2,
      type: "rating",
      catName: "Whiskers",
      adopterName: "Emily Liu",
      message: "Updated happiness rating to 4/5 stars",
      timestamp: "5 hours ago",
    },
    {
      id: 3,
      type: "note",
      catName: "Shadow",
      adopterName: "David Lee",
      message: "Added note about Shadow's improved appetite",
      timestamp: "1 day ago",
    },
  ]

  const followUps = [
    { id: "1", adopter: "Alice Smith", cat: "Mittens", date: "2024-07-25", status: "Upcoming" },
    { id: "2", adopter: "Bob Johnson", cat: "Whiskers", date: "2024-07-20", status: "Completed" },
    { id: "3", adopter: "Charlie Brown", cat: "Luna", date: "2024-07-15", status: "Overdue" },
    { id: "4", adopter: "Diana Prince", cat: "Shadow", date: "2024-08-01", status: "Upcoming" },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Due":
        return "bg-yellow-100 text-yellow-800"
      case "Overdue":
        return "bg-red-100 text-red-800"
      case "Scheduled":
        return "bg-blue-100 text-blue-800"
      case "Completed":
        return "bg-green-100 text-green-800"
      case "Pending":
        return "bg-gray-100 text-gray-800"
      case "Cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Due":
        return Clock
      case "Overdue":
        return AlertCircle
      case "Scheduled":
        return Calendar
      case "Completed":
        return CheckCircle
      case "Pending":
        return Clock
      case "Cancelled":
        return AlertCircle
      default:
        return Clock
    }
  }

  const renderStars = (score: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={`w-4 h-4 ${i < score ? "text-yellow-400 fill-current" : "text-gray-300"}`} />
    ))
  }

  const filteredFollowups = followups.filter((followup) => {
    const matchesSearch =
      followup.catName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      followup.adopterName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || followup.status.toLowerCase() === statusFilter.toLowerCase()
    const matchesType = typeFilter === "all" || followup.followupType.includes(typeFilter)
    return matchesSearch && matchesStatus && matchesType
  })

  return (
    <div className="flex min-h-screen w-full">
      <NgoSidebar />
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <h1 className="text-xl font-semibold">{t("followup.title")}</h1>
          <div className="ml-auto flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </header>
        <main className="flex flex-1 flex-col gap-8 p-4 md:p-8">
          <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>{t("followup.dashboard")}</CardTitle>
                <CardDescription>Overview of your adoption follow-ups.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">{t("followup.upcoming")}</span>
                  <span className="text-2xl font-bold text-blue-600">2</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">{t("followup.completed")}</span>
                  <span className="text-2xl font-bold text-green-600">15</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">{t("followup.overdue")}</span>
                  <span className="text-2xl font-bold text-red-600">1</span>
                </div>
                <Button className="w-full" asChild>
                  <Link href="/ngo/followup/new">{t("followup.schedule_new")}</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>{t("followup.upcoming")}</CardTitle>
                <CardDescription>Follow-ups scheduled for the near future.</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>{t("followup.adopter")}</TableHead>
                      <TableHead>{t("followup.cat")}</TableHead>
                      <TableHead>{t("followup.date")}</TableHead>
                      <TableHead>{t("followup.status")}</TableHead>
                      <TableHead className="text-right">{t("followup.actions")}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {followUps
                      .filter((f) => f.status === "Upcoming")
                      .map((followUp) => (
                        <TableRow key={followUp.id}>
                          <TableCell>{followUp.adopter}</TableCell>
                          <TableCell>{followUp.cat}</TableCell>
                          <TableCell>{followUp.date}</TableCell>
                          <TableCell>{followUp.status}</TableCell>
                          <TableCell className="text-right">
                            <Button variant="outline" size="sm" asChild>
                              <Link href={`/ngo/followup/${followUp.id}`}>{t("adoption.view_details")}</Link>
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    {followUps.filter((f) => f.status === "Upcoming").length === 0 && (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center text-muted-foreground">
                          {t("followup.no_followups")}
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">
              {t("followup.completed")} & {t("followup.overdue")}
            </h2>
            <Card>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>{t("followup.adopter")}</TableHead>
                      <TableHead>{t("followup.cat")}</TableHead>
                      <TableHead>{t("followup.date")}</TableHead>
                      <TableHead>{t("followup.status")}</TableHead>
                      <TableHead className="text-right">{t("followup.actions")}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {followUps
                      .filter((f) => f.status !== "Upcoming")
                      .map((followUp) => (
                        <TableRow key={followUp.id}>
                          <TableCell>{followUp.adopter}</TableCell>
                          <TableCell>{followUp.cat}</TableCell>
                          <TableCell>{followUp.date}</TableCell>
                          <TableCell>{followUp.status}</TableCell>
                          <TableCell className="text-right">
                            <Button variant="outline" size="sm" asChild>
                              <Link href={`/ngo/followup/${followUp.id}`}>{t("adoption.view_details")}</Link>
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    {followUps.filter((f) => f.status !== "Upcoming").length === 0 && (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center text-muted-foreground">
                          No completed or overdue follow-ups.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </section>
        </main>
        <footer className="border-t bg-background p-4 text-center text-sm text-gray-500 md:p-6">
          <p>{t("footer.rights")}</p>
        </footer>
      </SidebarInset>
    </div>
  )
}
