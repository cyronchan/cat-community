"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"

interface Cat {
  id: string
  name: string
  breed: string
  age: number
  gender: "Male" | "Female"
  image: string
  description: string
}

export default function AdoptionPage() {
  const { t } = useLanguage()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedFilters, setSelectedFilters] = useState({
    age: "any",
    breed: "any",
  })

  const availableCats: Cat[] = [
    {
      id: "1",
      name: "Luna",
      age: 3,
      breed: "Mixed Tabby",
      gender: "Female",
      image: "/placeholder.svg?height=300&width=400",
      description:
        "Luna is a sweet and playful tabby who loves attention and gets along well with other cats. She's been with us for 2 months and is ready for her forever home!",
    },
    {
      id: "2",
      name: "Mochi",
      age: 1,
      breed: "British Shorthair Mix",
      gender: "Male",
      image: "/placeholder.svg?height=300&width=400",
      description:
        "Mochi is a gentle kitten who loves to explore and play. He's perfect for first-time cat owners and adapts well to new environments.",
    },
    {
      id: "3",
      name: "Shadow",
      age: 4,
      breed: "Black Domestic",
      gender: "Male",
      image: "/placeholder.svg?height=300&width=400",
      description:
        "Shadow is a mature, calm cat who would do well in a quiet home. He's very loyal to his humans and enjoys peaceful environments.",
    },
    {
      id: "4",
      name: "Bella",
      age: 1,
      breed: "Calico",
      gender: "Female",
      image: "/placeholder.svg?height=300&width=400",
      description:
        "Bella is a smart and energetic calico who loves to 'talk' to her humans. She's very interactive and would thrive with an active family.",
    },
  ]

  const filteredCats = availableCats.filter((cat) => {
    const matchesSearch =
      cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cat.breed.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesAge =
      selectedFilters.age === "any" ||
      (selectedFilters.age === "kitten" && cat.age <= 1) ||
      (selectedFilters.age === "adult" && cat.age > 1 && cat.age < 7) ||
      (selectedFilters.age === "senior" && cat.age >= 7)

    const matchesBreed =
      selectedFilters.breed === "any" || cat.breed.toLowerCase().includes(selectedFilters.breed.toLowerCase())

    return matchesSearch && matchesAge && matchesBreed
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="relative">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-2">
            {t("adoption.page.title")}
            <span className="inline-block ml-2 cat-wiggle">💕</span>
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-lg">
            {t("adoption.page.subtitle")}
            <span className="inline-block ml-2 float">🏠</span>
          </p>
        </div>
        <Link href="/adoption/application">
          <Button className="cat-button cat-gradient-pink text-white shadow-xl border-0 px-6 py-3">
            {t("adoption.page.startJourneyButton")}
            <span className="ml-2">🐾</span>
          </Button>
        </Link>
      </div>

      {/* Search and Filters */}
      <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur border-0 shadow-lg">
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <Input
                  placeholder={t("adoption.page.searchPlaceholder")}
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Select
                value={selectedFilters.age}
                onValueChange={(value) => setSelectedFilters({ ...selectedFilters, age: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder={t("adoption.page.selectAge")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">{t("adoption.page.anyAge")}</SelectItem>
                  <SelectItem value="kitten">{t("adoption.page.age.kitten")}</SelectItem>
                  <SelectItem value="adult">{t("adoption.page.age.adult")}</SelectItem>
                  <SelectItem value="senior">{t("adoption.page.age.senior")}</SelectItem>
                </SelectContent>
              </Select>

              <Select
                value={selectedFilters.breed}
                onValueChange={(value) => setSelectedFilters({ ...selectedFilters, breed: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder={t("adoption.page.selectBreed")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">{t("adoption.page.anyBreed")}</SelectItem>
                  <SelectItem value="siamese">Siamese</SelectItem>
                  <SelectItem value="bombay">Bombay</SelectItem>
                  <SelectItem value="domestic shorthair">Domestic Shorthair</SelectItem>
                  <SelectItem value="ragdoll">Ragdoll</SelectItem>
                  <SelectItem value="mixed tabby">Mixed Tabby</SelectItem>
                  <SelectItem value="british shorthair mix">British Shorthair Mix</SelectItem>
                  <SelectItem value="black domestic">Black Domestic</SelectItem>
                  <SelectItem value="calico">Calico</SelectItem>
                </SelectContent>
              </Select>

              <Button
                variant="outline"
                onClick={() => setSelectedFilters({ age: "any", breed: "any" })}
                className="bg-transparent"
              >
                {t("adoption.page.clearFilters")}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>{t("adoption.page.browseTitle")}</CardTitle>
            <CardDescription>{t("adoption.page.browseDescription")}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredCats.map((cat) => (
                <Card key={cat.id} className="flex flex-col">
                  <Image
                    src={cat.image || "/placeholder.svg"}
                    alt={cat.name}
                    width={300}
                    height={200}
                    className="rounded-t-lg object-cover w-full h-48"
                  />
                  <CardContent className="p-4 flex-1 flex flex-col">
                    <h3 className="text-lg font-semibold">{cat.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {cat.breed}, {cat.age} years old, {cat.gender}
                    </p>
                    <p className="text-sm mt-2 flex-1">{cat.description}</p>
                    <Button asChild className="mt-4 w-full">
                      <Link href={`/adoption/application?catId=${cat.id}`}>
                        {t("adoption.page.adoptButton", { name: cat.name })}
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
