"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger, SidebarInset } from "@/components/ui/sidebar"
import { NgoSidebar } from "@/components/ngo-sidebar"
import { useLanguage } from "@/contexts/language-context"
import { LanguageSwitcher } from "@/components/language-switcher"
import { ThemeToggle } from "@/components/theme-toggle"
import { useParams } from "next/navigation"

export default function FollowUpDetailsPage() {
  const { t } = useLanguage()
  const params = useParams()
  const followUpId = params.id // Get the follow-up ID from the URL

  // Sample data (replace with actual data fetching)
  const followUp = {
    id: followUpId,
    adopterName: "Alice Smith",
    adopterEmail: "alice.smith@example.com",
    adopterPhone: "+123 456 7890",
    catName: "Mittens",
    catBreed: "Siamese",
    catAge: "3 years",
    catGender: "Female",
    catDescription: "A shy but affectionate cat.",
    scheduledDate: "2024-07-25",
    status: "Upcoming",
    history: [
      { date: "2024-07-01", notes: "Initial check-in, cat settling well. Adopter happy.", happinessScore: 4 },
      {
        date: "2024-07-10",
        notes: "Cat is playful, eating well. Minor scratching issue being addressed.",
        happinessScore: 3,
      },
    ],
  }

  return (
    <div className="flex min-h-screen w-full">
      <NgoSidebar />
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <h1 className="text-xl font-semibold">{t("followup.details.title")}</h1>
          <div className="ml-auto flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </header>
        <main className="flex flex-1 flex-col gap-8 p-4 md:p-8">
          <Card className="w-full max-w-4xl mx-auto">
            <CardHeader>
              <CardTitle>
                {t("followup.details.title")} for {followUp.catName}
              </CardTitle>
              <CardDescription>
                Scheduled for: {followUp.scheduledDate} | Status: {followUp.status}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold">{t("followup.details.adopter_info")}</h3>
                  <p>
                    <strong>{t("followup.details.name")}:</strong> {followUp.adopterName}
                  </p>
                  <p>
                    <strong>{t("followup.details.email")}:</strong> {followUp.adopterEmail}
                  </p>
                  <p>
                    <strong>{t("followup.details.phone")}:</strong> {followUp.adopterPhone}
                  </p>
                  <Button variant="outline" className="mt-2 bg-transparent">
                    {t("adoption.application_details.contact_applicant")}
                  </Button>
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold">{t("followup.details.cat_info")}</h3>
                  <p>
                    <strong>{t("adoption.application_details.cat_name")}:</strong> {followUp.catName}
                  </p>
                  <p>
                    <strong>{t("adoption.application_details.cat_breed")}:</strong> {followUp.catBreed}
                  </p>
                  <p>
                    <strong>{t("adoption.application_details.cat_age")}:</strong> {followUp.catAge}
                  </p>
                  <p>
                    <strong>{t("adoption.application_details.cat_gender")}:</strong> {followUp.catGender}
                  </p>
                  <p>
                    <strong>{t("adoption.application_details.cat_description")}:</strong> {followUp.catDescription}
                  </p>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="text-lg font-semibold">{t("followup.details.followup_history")}</h3>
                {followUp.history.length > 0 ? (
                  <div className="space-y-4">
                    {followUp.history.map((entry, index) => (
                      <Card key={index} className="p-4">
                        <p className="text-sm text-muted-foreground">
                          {t("followup.details.date")}: {entry.date}
                        </p>
                        <p className="mt-1">
                          <strong>{t("followup.details.notes")}:</strong> {entry.notes}
                        </p>
                        <p className="mt-1">
                          <strong>{t("followup.details.happiness_score")}:</strong> {entry.happinessScore} / 5
                        </p>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground">{t("followup.details.no_history")}</p>
                )}
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="text-lg font-semibold">{t("followup.details.add_note")}</h3>
                <div className="grid gap-2">
                  <Label htmlFor="new-note">{t("followup.details.note_label")}</Label>
                  <Textarea id="new-note" placeholder="Add your follow-up notes here..." rows={4} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="happiness-score">{t("followup.details.score_label")}</Label>
                  <Input id="happiness-score" type="number" min={1} max={5} placeholder="e.g., 4" />
                </div>
                <div className="flex gap-2">
                  <Button className="flex-1">{t("followup.details.add_button")}</Button>
                  <Button variant="outline" className="flex-1 bg-transparent">
                    {t("followup.details.mark_completed")}
                  </Button>
                </div>
                <Button variant="secondary" className="w-full">
                  {t("followup.details.schedule_next")}
                </Button>
              </div>
            </CardContent>
          </Card>
        </main>
        <footer className="border-t bg-background p-4 text-center text-sm text-gray-500 md:p-6">
          <p>{t("footer.rights")}</p>
        </footer>
      </SidebarInset>
    </div>
  )
}
