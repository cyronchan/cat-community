import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { LanguageSwitcher } from "@/components/language-switcher"
import { ThemeToggle } from "@/components/theme-toggle"

export default function HealthPage() {
  return (
    <div className="flex min-h-screen w-full">
      <AppSidebar />
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <h1 className="text-xl font-semibold">Health Tracking</h1>
          <div className="ml-auto flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </header>
        <main className="flex flex-1 flex-col gap-8 p-4 md:p-8">
          <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Daily Health Log</CardTitle>
                <CardDescription>Record your cat's daily health observations.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="mood">Mood</Label>
                  <Input id="mood" placeholder="e.g., Playful, Calm, Energetic" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="appetite">Appetite</Label>
                  <Input id="appetite" placeholder="e.g., Normal, Reduced, Increased" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="water-intake">Water Intake</Label>
                  <Input id="water-intake" placeholder="e.g., Normal, Low, High" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="notes">Additional Notes</Label>
                  <Textarea id="notes" placeholder="Any other observations..." />
                </div>
                <Button className="w-full">Save Daily Log</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Medication Reminders</CardTitle>
                <CardDescription>Set up reminders for your cat's medication.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="medication-name">Medication Name</Label>
                  <Input id="medication-name" placeholder="e.g., Flea Treatment" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="dosage">Dosage</Label>
                  <Input id="dosage" placeholder="e.g., 1 pill, 0.5ml" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="frequency">Frequency</Label>
                  <Input id="frequency" placeholder="e.g., Once daily, Every 3 days" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="next-dose">Next Dose Date/Time</Label>
                  <Input id="next-dose" type="datetime-local" />
                </div>
                <Button className="w-full">Add Reminder</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Vet Appointments</CardTitle>
                <CardDescription>Manage your cat's veterinary appointments.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="vet-name">Vet Clinic/Name</Label>
                  <Input id="vet-name" placeholder="e.g., City Vet Clinic" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="appointment-date">Appointment Date/Time</Label>
                  <Input id="appointment-date" type="datetime-local" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="reason">Reason for Visit</Label>
                  <Textarea id="reason" placeholder="e.g., Annual check-up, Vaccination" />
                </div>
                <Button className="w-full">Schedule Appointment</Button>
              </CardContent>
            </Card>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Health History</h2>
            <Card>
              <CardContent className="p-4">
                <div className="space-y-4">
                  <div className="border-b pb-2">
                    <h3 className="font-semibold">Annual Check-up - 2023/10/26</h3>
                    <p className="text-sm text-gray-600">
                      Weight: 4.5kg, Healthy. Recommended dental cleaning next year.
                    </p>
                  </div>
                  <div className="border-b pb-2">
                    <h3 className="font-semibold">Vaccination - 2023/09/15</h3>
                    <p className="text-sm text-gray-600">FVRCP vaccine administered. Next due: 2024/09/15.</p>
                  </div>
                  <div>
                    <h3 className="font-semibold">Minor Injury - 2023/07/01</h3>
                    <p className="text-sm text-gray-600">Small cut on paw, cleaned and bandaged. Healed well.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>
        </main>
        <footer className="border-t bg-background p-4 text-center text-sm text-gray-500 md:p-6">
          <p>© 2024 CatLife Community. All rights reserved.</p>
        </footer>
      </SidebarInset>
    </div>
  )
}
