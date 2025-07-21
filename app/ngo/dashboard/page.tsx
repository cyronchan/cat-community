"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Activity, Users, Heart, Plus } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { LanguageSwitcher } from "@/components/language-switcher"
import { ThemeToggle } from "@/components/theme-toggle"
import { SidebarTrigger, SidebarInset } from "@/components/ui/sidebar"
import { NgoSidebar } from "@/components/ngo-sidebar"

export default function NGODashboardPage() {
  const { t } = useLanguage()

  const ngoName = "Cat Rescue HK" // Replace with actual NGO name from auth context

  const recentActivity = [
    { type: "cat_added", catName: "Whiskers", date: "2024-07-19" },
    { type: "application_received", catName: "Mittens", date: "2024-07-18" },
    { type: "followup_scheduled", adopterName: "Alice Smith", date: "2024-07-17" },
    { type: "story_published", storyTitle: "Whiskers' New Home", date: "2024-07-16" },
  ]

  const formatActivity = (activity: (typeof recentActivity)[0]) => {
    switch (activity.type) {
      case "cat_added":
        return t("dashboard.cat_added", { catName: activity.catName })
      case "application_received":
        return t("dashboard.application_received", { catName: activity.catName })
      case "followup_scheduled":
        return t("dashboard.followup_scheduled", { adopterName: activity.adopterName })
      case "story_published":
        return t("dashboard.story_published", { storyTitle: activity.storyTitle })
      default:
        return ""
    }
  }

  return (
    <div className="flex min-h-screen w-full">
      <NgoSidebar />
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <h1 className="text-xl font-semibold">{t("dashboard.title")}</h1>
          <div className="ml-auto flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </header>
        <main className="flex flex-1 flex-col gap-8 p-4 md:p-8">
          <section>
            <h2 className="text-2xl font-bold mb-4">{t("dashboard.welcome", { name: ngoName })}</h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{t("dashboard.total_cats")}</CardTitle>
                  <Activity className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">50</div>
                  <p className="text-xs text-muted-foreground">Currently in your care</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{t("dashboard.cats_adopted")}</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">120</div>
                  <p className="text-xs text-muted-foreground">Total adoptions this year</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{t("dashboard.pending_applications")}</CardTitle>
                  <Heart className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">15</div>
                  <p className="text-xs text-muted-foreground">New applications to review</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{t("dashboard.upcoming_followups")}</CardTitle>
                  <Activity className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">8</div>
                  <p className="text-xs text-muted-foreground">Scheduled for next 7 days</p>
                </CardContent>
              </Card>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">{t("dashboard.recent_activity")}</h2>
            <Card>
              <CardContent className="p-4">
                {recentActivity.length > 0 ? (
                  <ul className="space-y-2">
                    {recentActivity.map((activity, index) => (
                      <li key={index} className="flex justify-between items-center text-sm">
                        <span>{formatActivity(activity)}</span>
                        <span className="text-muted-foreground">{activity.date}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted-foreground">{t("dashboard.no_recent_activity")}</p>
                )}
              </CardContent>
            </Card>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Button asChild variant="outline">
                <Link href="/ngo/cats/new">
                  <Plus className="mr-2 h-4 w-4" />
                  {t("sidebar.menu.add_cat")}
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/ngo/adoption">{t("sidebar.menu.manage_applications")}</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/ngo/followup">{t("sidebar.menu.manage_follow_ups")}</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/ngo/profile">{t("sidebar.menu.ngo_profile")}</Link>
              </Button>
            </div>
          </section>
        </main>
        <footer className="border-t bg-background p-4 text-center text-sm text-gray-500 md:p-6">
          <p>{t("footer.rights")}</p>
        </footer>
      </SidebarInset>
    </div>
  )
}
