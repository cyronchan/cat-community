"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Star, Camera, Plus, X, Save, Eye, Heart, Upload } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger, SidebarInset } from "@/components/ui/sidebar"
import { NgoSidebar } from "@/components/ngo-sidebar"
import { LanguageSwitcher } from "@/components/language-switcher"
import { ThemeToggle } from "@/components/theme-toggle"

export default function NewSuccessStoryPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [happinessScore, setHappinessScore] = useState(0)
  const [tags, setTags] = useState<string[]>([])
  const [newTag, setNewTag] = useState("")
  const [photos, setPhotos] = useState<string[]>([])
  const { t } = useLanguage()

  const [formData, setFormData] = useState({
    title: "",
    catName: "",
    adopterName: "",
    content: "",
    photos: [],
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }))
  }

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files)
      // In a real app, you'd upload these to storage and get URLs
      console.log(
        "Uploaded files:",
        filesArray.map((file) => file.name),
      )
      // For now, just store file names or mock URLs
      setFormData((prev) => ({
        ...prev,
        photos: [...prev.photos, ...filesArray.map((file) => URL.createObjectURL(file))],
      }))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("New Success Story Submitted:", formData)
    alert("Success story created successfully!")
    // Redirect or clear form
    setFormData({
      title: "",
      catName: "",
      adopterName: "",
      content: "",
      photos: [],
    })
  }

  // Mock data for adopted cats
  const adoptedCats = [
    { id: 1, name: "Luna", adopterName: "Sarah Chen", adoptionDate: "2024-01-15" },
    { id: 2, name: "Shadow", adopterName: "Michael Wong", adoptionDate: "2023-12-10" },
    { id: 3, name: "Whiskers", adopterName: "Emily Liu", adoptionDate: "2023-11-20" },
  ]

  const [storyData, setStoryData] = useState({
    catId: "",
    catName: "",
    adopterName: "",
    adoptionDate: "",
    storyTitle: "",
    excerpt: "",
    fullStory: "",
    featured: false,
    publiclyShared: true,
  })

  const suggestedTags = [
    "transformation",
    "shy-to-confident",
    "family-cat",
    "good-with-kids",
    "senior-cat",
    "special-needs",
    "healing",
    "companionship",
    "playful",
    "gentle",
    "rescue-success",
    "second-chance",
    "grateful",
    "emotional-support",
  ]

  const renderStars = (score: number, interactive = false, onScoreChange?: (score: number) => void) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-6 h-6 ${
          i < score ? "text-yellow-400 fill-current" : "text-gray-300"
        } ${interactive ? "cursor-pointer hover:text-yellow-400" : ""}`}
        onClick={interactive && onScoreChange ? () => onScoreChange(i + 1) : undefined}
      />
    ))
  }

  const handleCatSelection = (catId: string) => {
    const selectedCat = adoptedCats.find((cat) => cat.id.toString() === catId)
    if (selectedCat) {
      setStoryData({
        ...storyData,
        catId,
        catName: selectedCat.name,
        adopterName: selectedCat.adopterName,
        adoptionDate: selectedCat.adoptionDate,
      })
    }
  }

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()])
      setNewTag("")
    }
  }

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove))
  }

  const addSuggestedTag = (tag: string) => {
    if (!tags.includes(tag)) {
      setTags([...tags, tag])
    }
  }

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSave = () => {
    // Save story logic here
    console.log("Saving story:", { ...storyData, happinessScore, tags, photos })
  }

  const steps = [
    { number: 1, title: "Select Cat", description: "Choose the adopted cat" },
    { number: 2, title: "Story Details", description: "Write the success story" },
    { number: 3, title: "Photos & Tags", description: "Add photos and tags" },
    { number: 4, title: "Review & Publish", description: "Final review" },
  ]

  return (
    <div className="flex min-h-screen w-full">
      <NgoSidebar />
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <h1 className="text-xl font-semibold">{t("success_stories.new.title")}</h1>
          <div className="ml-auto flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </header>
        <main className="flex flex-1 flex-col gap-8 p-4 md:p-8">
          <Card className="w-full max-w-3xl mx-auto">
            <CardHeader>
              <CardTitle>{steps[currentStep - 1].title}</CardTitle>
              <CardDescription>{steps[currentStep - 1].description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Step 1: Select Cat */}
              {currentStep === 1 && (
                <div className="space-y-4">
                  <div>
                    <Label>Select Adopted Cat *</Label>
                    <Select value={storyData.catId} onValueChange={handleCatSelection}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Choose a cat..." />
                      </SelectTrigger>
                      <SelectContent>
                        {adoptedCats.map((cat) => (
                          <SelectItem key={cat.id} value={cat.id.toString()}>
                            {cat.name} - Adopted by {cat.adopterName} on{" "}
                            {new Date(cat.adoptionDate).toLocaleDateString()}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {storyData.catId && (
                    <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                      <h4 className="font-semibold text-green-800 dark:text-green-300 mb-2">Selected Cat Details</h4>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-green-600 dark:text-green-400">Cat Name:</span>
                          <p className="font-medium">{storyData.catName}</p>
                        </div>
                        <div>
                          <span className="text-green-600 dark:text-green-400">Adopter:</span>
                          <p className="font-medium">{storyData.adopterName}</p>
                        </div>
                        <div>
                          <span className="text-green-600 dark:text-green-400">Adoption Date:</span>
                          <p className="font-medium">{new Date(storyData.adoptionDate).toLocaleDateString()}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Step 2: Story Details */}
              {currentStep === 2 && (
                <form onSubmit={handleSubmit} className="grid gap-6">
                  <div className="grid gap-2">
                    <Label htmlFor="title">{t("success_stories.new.story_title_label")}</Label>
                    <Input id="title" value={formData.title} onChange={handleChange} required />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="catName">{t("success_stories.new.cat_name_label")}</Label>
                      <Input id="catName" value={formData.catName} onChange={handleChange} required />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="adopterName">{t("success_stories.new.adopter_name_label")}</Label>
                      <Input id="adopterName" value={formData.adopterName} onChange={handleChange} required />
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="content">{t("success_stories.new.story_content_label")}</Label>
                    <Textarea id="content" value={formData.content} onChange={handleChange} rows={8} required />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="photos">{t("success_stories.new.upload_photo_label")}</Label>
                    <Input id="photos" type="file" multiple onChange={handlePhotoUpload} accept="image/*" />
                    <div className="flex flex-wrap gap-2 mt-2">
                      {formData.photos.map((photoUrl, index) => (
                        <img
                          key={index}
                          src={photoUrl || "/placeholder.svg"}
                          alt={`Uploaded photo ${index + 1}`}
                          className="h-24 w-24 object-cover rounded-md"
                        />
                      ))}
                    </div>
                  </div>
                  <Button type="submit" className="w-full">
                    {t("success_stories.new.publish_button")}
                  </Button>
                </form>
              )}

              {/* Step 3: Photos & Tags */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <div>
                    <Label>Photos</Label>
                    <div className="mt-2 space-y-4">
                      <div className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg p-8 text-center">
                        <Camera className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                        <p className="text-slate-600 dark:text-slate-400 mb-4">
                          Upload photos of the cat in their new home
                        </p>
                        <Button variant="outline">
                          <Upload className="w-4 h-4 mr-2" />
                          Choose Photos
                        </Button>
                      </div>

                      {photos.length > 0 && (
                        <div className="grid grid-cols-3 gap-4">
                          {photos.map((photo, index) => (
                            <div key={index} className="relative">
                              <img
                                src={photo || "/placeholder.svg"}
                                alt={`Story photo ${index + 1}`}
                                className="w-full h-32 object-cover rounded-lg"
                              />
                              <Button
                                variant="outline"
                                size="sm"
                                className="absolute top-2 right-2 w-6 h-6 p-0 bg-transparent"
                                onClick={() => setPhotos(photos.filter((_, i) => i !== index))}
                              >
                                <X className="w-3 h-3" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <Label>Tags</Label>
                    <div className="mt-2 space-y-4">
                      <div className="flex gap-2">
                        <Input
                          placeholder="Add a custom tag..."
                          value={newTag}
                          onChange={(e) => setNewTag(e.target.value)}
                          onKeyPress={(e) => e.key === "Enter" && addTag()}
                        />
                        <Button onClick={addTag} variant="outline">
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>

                      {tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="flex items-center gap-1">
                              {tag}
                              <X className="w-3 h-3 cursor-pointer hover:text-red-500" onClick={() => removeTag(tag)} />
                            </Badge>
                          ))}
                        </div>
                      )}

                      <div>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">Suggested tags:</p>
                        <div className="flex flex-wrap gap-2">
                          {suggestedTags
                            .filter((tag) => !tags.includes(tag))
                            .slice(0, 8)
                            .map((tag) => (
                              <Badge
                                key={tag}
                                variant="outline"
                                className="cursor-pointer hover:bg-green-50 hover:border-green-300"
                                onClick={() => addSuggestedTag(tag)}
                              >
                                <Plus className="w-3 h-3 mr-1" />
                                {tag}
                              </Badge>
                            ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Review & Publish */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 border border-blue-200 dark:border-blue-800">
                    <h3 className="font-semibold text-blue-800 dark:text-blue-300 mb-4">Story Preview</h3>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-bold text-lg text-slate-800 dark:text-white">{formData.title}</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          {formData.catName} • Adopted by {formData.adopterName}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="flex">{renderStars(happinessScore)}</div>
                        <span className="text-sm text-slate-600 dark:text-slate-400">{happinessScore}/5</span>
                      </div>

                      <p className="text-slate-700 dark:text-slate-300">{formData.content}</p>

                      {tags.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {tags.map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="featured"
                        checked={storyData.featured}
                        onCheckedChange={(checked) => setStoryData({ ...storyData, featured: !!checked })}
                      />
                      <Label htmlFor="featured" className="text-sm">
                        Mark as featured story
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="public"
                        checked={storyData.publiclyShared}
                        onCheckedChange={(checked) => setStoryData({ ...storyData, publiclyShared: !!checked })}
                      />
                      <Label htmlFor="public" className="text-sm">
                        Share publicly (visible on adoption website)
                      </Label>
                    </div>
                  </div>

                  <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border border-green-200 dark:border-green-800">
                    <div className="flex items-start gap-3">
                      <Heart className="w-5 h-5 text-green-600 mt-0.5" />
                      <div>
                        <h4 className="text-sm font-medium text-green-800 dark:text-green-300 mb-1">
                          Ready to inspire others!
                        </h4>
                        <p className="text-sm text-green-700 dark:text-green-400">
                          Your success story will help potential adopters see the joy that rescue cats can bring to
                          their lives.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between pt-6 border-t border-slate-200 dark:border-slate-700">
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={currentStep === 1}
                  className="bg-transparent"
                >
                  Previous
                </Button>

                <div className="flex gap-3">
                  {currentStep < 4 ? (
                    <Button
                      onClick={handleNext}
                      className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white"
                      disabled={
                        (currentStep === 1 && !storyData.catId) ||
                        (currentStep === 2 &&
                          (!formData.title ||
                            !formData.catName ||
                            !formData.adopterName ||
                            !formData.content ||
                            happinessScore === 0))
                      }
                    >
                      Next Step
                    </Button>
                  ) : (
                    <>
                      <Button variant="outline" className="bg-transparent">
                        <Eye className="w-4 h-4 mr-2" />
                        Preview
                      </Button>
                      <Button
                        onClick={handleSave}
                        className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white"
                      >
                        <Save className="w-4 h-4 mr-2" />
                        Publish Story
                      </Button>
                    </>
                  )}
                </div>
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
