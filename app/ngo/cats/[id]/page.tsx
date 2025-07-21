"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger, SidebarInset } from "@/components/ui/sidebar"
import { NgoSidebar } from "@/components/ngo-sidebar"
import { useLanguage } from "@/contexts/language-context"
import { LanguageSwitcher } from "@/components/language-switcher"
import { ThemeToggle } from "@/components/theme-toggle"
import { useParams } from "next/navigation"

export default function EditCatProfilePage() {
  const { t } = useLanguage()
  const params = useParams()
  const catId = params.id // Get the cat ID from the URL

  // Sample cat data (replace with actual data fetching based on catId)
  const cat = {
    id: catId,
    name: "Whiskers",
    breed: "Domestic Shorthair",
    age: 2,
    gender: "female",
    description: "A playful and affectionate cat looking for a loving home.",
    healthStatus: "Healthy",
    vaccinationStatus: "vaccinated",
    spayedNeutered: "yes",
    temperament: ["friendly", "playful"],
    photo: "/placeholder.svg?height=200&width=300",
  }

  return (
    <div className="flex min-h-screen w-full">
      <NgoSidebar />
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <h1 className="text-xl font-semibold">{t("cats.edit.title")}</h1>
          <div className="ml-auto flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </header>
        <main className="flex flex-1 flex-col gap-8 p-4 md:p-8">
          <Card className="w-full max-w-3xl mx-auto">
            <CardHeader>
              <CardTitle>
                {t("cats.edit.title")}: {cat.name}
              </CardTitle>
              <CardDescription>Update the details for {cat.name}'s profile.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex justify-center mb-4">
                <img
                  src={cat.photo || "/placeholder.svg"}
                  alt={cat.name}
                  className="w-48 h-48 object-cover rounded-full border-4 border-purple-200"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="cat-name">{t("cats.new.name_label")}</Label>
                <Input id="cat-name" defaultValue={cat.name} required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="breed">{t("cats.new.breed_label")}</Label>
                <Input id="breed" defaultValue={cat.breed} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="age">{t("cats.new.age_label")}</Label>
                <Input id="age" type="number" defaultValue={cat.age} min={0} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="gender">{t("cats.new.gender_label")}</Label>
                <RadioGroup defaultValue={cat.gender} className="flex space-x-4">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="male" id="male" />
                    <Label htmlFor="male">{t("cats.new.gender_male")}</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="female" id="female" />
                    <Label htmlFor="female">{t("cats.new.gender_female")}</Label>
                  </div>
                </RadioGroup>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="description">{t("cats.new.description_label")}</Label>
                <Textarea id="description" defaultValue={cat.description} rows={4} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="health-status">{t("cats.new.health_status_label")}</Label>
                <Input id="health-status" defaultValue={cat.healthStatus} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="vaccination-status">{t("cats.new.vaccination_status_label")}</Label>
                <RadioGroup defaultValue={cat.vaccinationStatus} className="flex space-x-4">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="vaccinated" id="vaccinated" />
                    <Label htmlFor="vaccinated">{t("cats.new.vaccinated")}</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="not-vaccinated" id="not-vaccinated" />
                    <Label htmlFor="not-vaccinated">{t("cats.new.not_vaccinated")}</Label>
                  </div>
                </RadioGroup>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="spayed-neutered">{t("cats.new.spayed_neutered_label")}</Label>
                <RadioGroup defaultValue={cat.spayedNeutered} className="flex space-x-4">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="spayed-yes" />
                    <Label htmlFor="spayed-yes">{t("cats.new.yes")}</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="spayed-no" />
                    <Label htmlFor="spayed-no">{t("cats.new.no")}</Label>
                  </div>
                </RadioGroup>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="temperament">{t("cats.new.temperament_label")}</Label>
                <div className="flex flex-wrap gap-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="friendly" checked={cat.temperament.includes("friendly")} />
                    <Label htmlFor="friendly">{t("cats.new.temperament_friendly")}</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="shy" checked={cat.temperament.includes("shy")} />
                    <Label htmlFor="shy">{t("cats.new.temperament_shy")}</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="playful" checked={cat.temperament.includes("playful")} />
                    <Label htmlFor="playful">{t("cats.new.temperament_playful")}</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="calm" checked={cat.temperament.includes("calm")} />
                    <Label htmlFor="calm">{t("cats.new.temperament_calm")}</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="curious" checked={cat.temperament.includes("curious")} />
                    <Label htmlFor="curious">{t("cats.new.temperament_curious")}</Label>
                  </div>
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="photo">{t("cats.new.photo_label")}</Label>
                <Input id="photo" type="file" accept="image/*" />
              </div>
              <Button className="w-full">{t("cats.edit.save_button")}</Button>
            </CardContent>
          </Card>

          <section>
            <h2 className="text-2xl font-bold mb-4">{t("cats.life_journey.title", { catName: cat.name })}</h2>
            <Card className="w-full max-w-3xl mx-auto">
              <CardHeader>
                <CardTitle>{t("cats.life_journey.add_entry")}</CardTitle>
                <CardDescription>Add a new milestone or event to {cat.name}'s life journey.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="entry-title">{t("cats.life_journey.entry_title_label")}</Label>
                  <Input id="entry-title" placeholder="e.g., First Vet Visit, New Favorite Toy" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="entry-date">{t("cats.life_journey.entry_date_label")}</Label>
                  <Input id="entry-date" type="date" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="entry-description">{t("cats.life_journey.entry_description_label")}</Label>
                  <Textarea id="entry-description" placeholder="Describe this moment..." rows={4} />
                </div>
                <Button className="w-full">{t("cats.life_journey.add_entry_button")}</Button>
              </CardContent>
            </Card>

            <div className="relative pl-8 mt-8">
              <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gray-300 dark:bg-gray-700" />
              <div className="space-y-6">
                {/* Sample Journey Entries */}
                <div className="relative">
                  <div className="absolute -left-3 top-0 h-6 w-6 rounded-full bg-purple-600 flex items-center justify-center text-white text-xs font-bold">
                    🐾
                  </div>
                  <Card className="ml-4">
                    <CardHeader>
                      <CardTitle className="text-lg">Rescued from Street</CardTitle>
                      <CardDescription>2023-09-10</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p>
                        Whiskers was found wandering near a busy market, malnourished and scared. She was brought to our
                        shelter for care.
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
                      <CardTitle className="text-lg">First Vet Check-up</CardTitle>
                      <CardDescription>2023-09-15</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p>
                        Initial vet visit confirmed she was healthy overall, just needed some good food and a lot of
                        love. Received first vaccinations.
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
                      <CardTitle className="text-lg">Learned to Trust</CardTitle>
                      <CardDescription>2023-10-05</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p>
                        After weeks of gentle interaction, Whiskers started purring and seeking affection. She loves
                        head scratches now!
                      </p>
                    </CardContent>
                  </Card>
                </div>
                {/* End Sample Journey Entries */}
                {/* {cat.lifeJourney.length === 0 && (
                  <p className="text-muted-foreground text-center">{t("cats.life_journey.no_entries")}</p>
                )} */}
              </div>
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
