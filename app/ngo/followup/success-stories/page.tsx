"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger, SidebarInset } from "@/components/ui/sidebar"
import { NgoSidebar } from "@/components/ngo-sidebar"
import { useLanguage } from "@/contexts/language-context"
import { LanguageSwitcher } from "@/components/language-switcher"
import { ThemeToggle } from "@/components/theme-toggle"

export default function SuccessStoriesPage() {
  const { t } = useLanguage()

  // Sample data (replace with actual data fetching)
  const successStories = [
    {
      id: "1",
      title: "Whiskers Finds Her Forever Home",
      catName: "Whiskers",
      adopterName: "The Smith Family",
      datePublished: "2024-07-10",
      photo: "/placeholder.svg?height=200&width=300",
    },
    {
      id: "2",
      title: "Shadow's Journey to Happiness",
      catName: "Shadow",
      adopterName: "Maria Rodriguez",
      datePublished: "2024-06-25",
      photo: "/placeholder.svg?height=200&width=300",
    },
    {
      id: "3",
      title: "Luna's New Adventures",
      catName: "Luna",
      adopterName: "David & Sarah Lee",
      datePublished: "2024-06-01",
      photo: "/placeholder.svg?height=200&width=300",
    },
  ]

  return (
    <div className="flex min-h-screen w-full">
      <NgoSidebar />
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <h1 className="text-xl font-semibold">{t("success_stories.title")}</h1>
          <div className="ml-auto flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </header>
        <main className="flex flex-1 flex-col gap-8 p-4 md:p-8">
          <section className="flex justify-end">
            <Button asChild>
              <Link href="/ngo/followup/success-stories/new">{t("success_stories.create_new")}</Link>
            </Button>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">{t("success_stories.title")}</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {successStories.length > 0 ? (
                successStories.map((story) => (
                  <Card key={story.id}>
                    <CardContent className="p-4">
                      <img
                        src={story.photo || "/placeholder.svg"}
                        alt={story.title}
                        className="w-full h-48 object-cover rounded-md mb-4"
                      />
                      <h3 className="text-lg font-semibold">{story.title}</h3>
                      <p className="text-sm text-gray-600">
                        {t("success_stories.cat_name")}: {story.catName}
                      </p>
                      <p className="text-sm text-gray-600">
                        {t("success_stories.adopter_name")}: {story.adopterName}
                      </p>
                      <p className="text-sm text-muted-foreground mt-2">
                        {t("success_stories.date_published")}: {story.datePublished}
                      </p>
                      <Button className="mt-4 w-full" asChild>
                        <Link href={`/ngo/followup/success-stories/${story.id}`}>
                          {t("success_stories.view_story")}
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <p className="col-span-full text-center text-muted-foreground">{t("success_stories.no_stories")}</p>
              )}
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
