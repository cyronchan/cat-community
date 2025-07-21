"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"
import { LanguageSwitcher } from "@/components/language-switcher"
import { ThemeToggle } from "@/components/theme-toggle"
import { SidebarTrigger, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { Activity, Users, Heart } from "@/components/icons" // Importing the missing variables

export default function DashboardPage() {
  const { t } = useLanguage()

  const userName = "User" // Replace with actual user name from auth context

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
      <AppSidebar />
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
            <h2 className="text-2xl font-bold mb-4">{t("dashboard.welcome", { name: userName })}</h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{t("dashboard.total_cats")}</CardTitle>
                  <Activity className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">2,350</div>
                  <p className="text-xs text-muted-foreground">+20.1% from last month</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{t("dashboard.cats_adopted")}</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">+1,234</div>
                  <p className="text-xs text-muted-foreground">+180.1% from last month</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{t("dashboard.pending_applications")}</CardTitle>
                  <Heart className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">128</div>
                  <p className="text-xs text-muted-foreground">+19% from last month</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{t("dashboard.upcoming_followups")}</CardTitle>
                  <Activity className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">32</div>
                  <p className="text-xs text-muted-foreground">+5% from last month</p>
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
                <Link href="/ngo/cats/new">{t("sidebar.menu.add_cat")}</Link>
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
