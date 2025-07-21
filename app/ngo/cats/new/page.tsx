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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger, SidebarInset } from "@/components/ui/sidebar"
import { NgoSidebar } from "@/components/ngo-sidebar"
import { LanguageSwitcher } from "@/components/language-switcher"
import { ThemeToggle } from "@/components/theme-toggle"
import { Heart, Upload, Stethoscope, Smile, BookOpen, Home, ArrowLeft, ArrowRight, Save, Camera } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

export default function AddNewCatPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    // Step 1: Basic Information
    name: "",
    age: "",
    ageUnit: "years",
    gender: "",
    breed: "",
    color: "",
    size: "",
    weight: "",
    description: "",
    image: null,

    // Step 2: Health Information
    spayedNeutered: "",
    vaccinated: false,
    neutered: false,
    microchipped: false,
    healthConditions: [],
    medications: "",
    lastVetVisit: "",
    specialNeeds: "",

    // Step 3: Personality & Behavior
    personality: [],
    goodWithCats: "",
    goodWithDogs: "",
    goodWithKids: "",
    energyLevel: "",
    socialLevel: "",
    litterTrained: "",

    // Step 4: Rescue Story
    rescueDate: "",
    rescueLocation: "",
    rescueStory: "",
    previousOwner: "",
    reasonForRescue: "",

    // Step 5: Adoption Details
    adoptionFee: "",
    availableFrom: "",
    specialRequirements: "",
    idealHome: "",
    photos: [],
    status: "available",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const { t } = useLanguage()

  const breeds = [
    "Domestic Shorthair",
    "Domestic Longhair",
    "Persian",
    "Siamese",
    "Maine Coon",
    "British Shorthair",
    "Ragdoll",
    "Bengal",
    "Russian Blue",
    "Scottish Fold",
    "Abyssinian",
    "Birman",
    "Mixed Breed",
    "Unknown",
    "Other",
  ]

  const colors = [
    "Black",
    "White",
    "Orange/Ginger",
    "Gray",
    "Brown",
    "Cream",
    "Tabby",
    "Calico",
    "Tortoiseshell",
    "Tuxedo",
    "Bicolor",
    "Tricolor",
  ]

  const personalityTraits = [
    "Affectionate",
    "Independent",
    "Playful",
    "Calm",
    "Curious",
    "Shy",
    "Outgoing",
    "Gentle",
    "Active",
    "Lazy",
    "Vocal",
    "Quiet",
    "Cuddly",
    "Adventurous",
    "Protective",
    "Friendly",
  ]

  const healthConditions = [
    "None",
    "Dental Issues",
    "Eye Problems",
    "Skin Conditions",
    "Respiratory Issues",
    "Digestive Problems",
    "Joint Issues",
    "Heart Condition",
    "Kidney Disease",
    "Diabetes",
    "Allergies",
    "Other",
  ]

  const handlePersonalityToggle = (trait: string) => {
    const traits = formData.personality as string[]
    if (traits.includes(trait)) {
      setFormData({
        ...formData,
        personality: traits.filter((t) => t !== trait),
      })
    } else {
      setFormData({
        ...formData,
        personality: [...traits, trait],
      })
    }
  }

  const handleHealthConditionToggle = (condition: string) => {
    const conditions = formData.healthConditions as string[]
    if (conditions.includes(condition)) {
      setFormData({
        ...formData,
        healthConditions: conditions.filter((c) => c !== condition),
      })
    } else {
      setFormData({
        ...formData,
        healthConditions: [...conditions, condition],
      })
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value, type, checked } = e.target as HTMLInputElement
    setFormData((prev) => ({
      ...prev,
      [id]: type === "checkbox" ? checked : value,
    }))
  }

  const handleRadioChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      gender: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    if (currentStep < 5) {
      setCurrentStep(currentStep + 1)
      setIsLoading(false)
      return
    }

    // Final submission
    setTimeout(() => {
      window.location.href = "/ngo/cats"
    }, 2000)
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">{t("catName")}</Label>
                <Input
                  id="name"
                  placeholder="e.g., Luna"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="gender">{t("gender")}</Label>
                <Select value={formData.gender} onValueChange={(value) => setFormData({ ...formData, gender: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder={t("selectGender")} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">{t("male")}</SelectItem>
                    <SelectItem value="female">{t("female")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="age">{t("age")}</Label>
                <Input
                  id="age"
                  type="number"
                  placeholder="2"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="ageUnit">Age Unit</Label>
                <Select
                  value={formData.ageUnit}
                  onValueChange={(value) => setFormData({ ...formData, ageUnit: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="months">{t("months")}</SelectItem>
                    <SelectItem value="years">{t("years")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="weight">Weight (kg)</Label>
                <Input
                  id="weight"
                  type="number"
                  step="0.1"
                  placeholder="4.5"
                  value={formData.weight}
                  onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="breed">{t("breed")}</Label>
                <Select value={formData.breed} onValueChange={(value) => setFormData({ ...formData, breed: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder={t("selectBreed")} />
                  </SelectTrigger>
                  <SelectContent>
                    {breeds.map((breed) => (
                      <SelectItem key={breed} value={breed}>
                        {breed}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="color">Color/Pattern</Label>
                <Select value={formData.color} onValueChange={(value) => setFormData({ ...formData, color: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder={t("selectColor")} />
                  </SelectTrigger>
                  <SelectContent>
                    {colors.map((color) => (
                      <SelectItem key={color} value={color}>
                        {color}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="size">Size</Label>
              <RadioGroup
                value={formData.size}
                onValueChange={(value) => setFormData({ ...formData, size: value })}
                className="flex flex-row space-x-6"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="small" id="small" />
                  <Label htmlFor="small">{t("small")}</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="medium" id="medium" />
                  <Label htmlFor="medium">{t("medium")}</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="large" id="large" />
                  <Label htmlFor="large">{t("large")}</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="description">{t("description")}</Label>
                <Textarea
                  id="description"
                  placeholder={t("tellUsAboutTheCat")}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="min-h-[80px]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="image">{t("uploadImage")}</Label>
                <Input
                  id="image"
                  type="file"
                  onChange={(e) => setFormData({ ...formData, image: e.target.files?.[0] })}
                />
              </div>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-3">
                <Label>{t("spayedNeutered")}</Label>
                <RadioGroup
                  value={formData.spayedNeutered}
                  onValueChange={(value) => setFormData({ ...formData, spayedNeutered: value })}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="spayed-yes" />
                    <Label htmlFor="spayed-yes">{t("yes")}</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="spayed-no" />
                    <Label htmlFor="spayed-no">{t("no")}</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="scheduled" id="spayed-scheduled" />
                    <Label htmlFor="spayed-scheduled">{t("scheduled")}</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label>{t("vaccinated")}</Label>
                <RadioGroup
                  value={formData.vaccinated ? "yes" : "no"}
                  onValueChange={(value) => setFormData({ ...formData, vaccinated: value === "yes" })}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="vacc-current" />
                    <Label htmlFor="vacc-current">{t("yes")}</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="vacc-none" />
                    <Label htmlFor="vacc-none">{t("no")}</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label>{t("neutered")}</Label>
                <RadioGroup
                  value={formData.neutered ? "yes" : "no"}
                  onValueChange={(value) => setFormData({ ...formData, neutered: value === "yes" })}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="neutered-yes" />
                    <Label htmlFor="neutered-yes">{t("yes")}</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="neutered-no" />
                    <Label htmlFor="neutered-no">{t("no")}</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label>{t("microchipped")}</Label>
                <RadioGroup
                  value={formData.microchipped ? "yes" : "no"}
                  onValueChange={(value) => setFormData({ ...formData, microchipped: value === "yes" })}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="chip-yes" />
                    <Label htmlFor="chip-yes">{t("yes")}</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="chip-no" />
                    <Label htmlFor="chip-no">{t("no")}</Label>
                  </div>
                </RadioGroup>
              </div>
            </div>

            <div className="space-y-3">
              <Label>{t("healthConditions")}</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {healthConditions.map((condition) => (
                  <div key={condition} className="flex items-center space-x-2">
                    <Checkbox
                      id={condition}
                      checked={(formData.healthConditions as string[]).includes(condition)}
                      onCheckedChange={() => handleHealthConditionToggle(condition)}
                    />
                    <Label htmlFor={condition} className="text-sm font-normal">
                      {condition}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="medications">{t("currentMedications")}</Label>
                <Textarea
                  id="medications"
                  placeholder={t("listAnyMedications")}
                  value={formData.medications}
                  onChange={(e) => setFormData({ ...formData, medications: e.target.value })}
                  className="min-h-[80px]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="specialNeeds">{t("specialMedicalNeeds")}</Label>
                <Textarea
                  id="specialNeeds"
                  placeholder={t("anySpecialCare")}
                  value={formData.specialNeeds}
                  onChange={(e) => setFormData({ ...formData, specialNeeds: e.target.value })}
                  className="min-h-[80px]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="lastVetVisit">{t("lastVetVisit")}</Label>
              <Input
                id="lastVetVisit"
                type="date"
                value={formData.lastVetVisit}
                onChange={(e) => setFormData({ ...formData, lastVetVisit: e.target.value })}
              />
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <div className="space-y-3">
              <Label>{t("personalityTraits")}</Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {personalityTraits.map((trait) => (
                  <div key={trait} className="flex items-center space-x-2">
                    <Checkbox
                      id={trait}
                      checked={(formData.personality as string[]).includes(trait)}
                      onCheckedChange={() => handlePersonalityToggle(trait)}
                    />
                    <Label htmlFor={trait} className="text-sm font-normal">
                      {trait}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <Label>{t("goodWithCats")}</Label>
                <RadioGroup
                  value={formData.goodWithCats}
                  onValueChange={(value) => setFormData({ ...formData, goodWithCats: value })}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="cats-yes" />
                    <Label htmlFor="cats-yes">{t("yes")}</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="cats-no" />
                    <Label htmlFor="cats-no">{t("no")}</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="unknown" id="cats-unknown" />
                    <Label htmlFor="cats-unknown">{t("unknown")}</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label>{t("goodWithDogs")}</Label>
                <RadioGroup
                  value={formData.goodWithDogs}
                  onValueChange={(value) => setFormData({ ...formData, goodWithDogs: value })}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="dogs-yes" />
                    <Label htmlFor="dogs-yes">{t("yes")}</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="dogs-no" />
                    <Label htmlFor="dogs-no">{t("no")}</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="unknown" id="dogs-unknown" />
                    <Label htmlFor="dogs-unknown">{t("unknown")}</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label>{t("goodWithKids")}</Label>
                <RadioGroup
                  value={formData.goodWithKids}
                  onValueChange={(value) => setFormData({ ...formData, goodWithKids: value })}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="kids-yes" />
                    <Label htmlFor="kids-yes">{t("yes")}</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="kids-no" />
                    <Label htmlFor="kids-no">{t("no")}</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="unknown" id="kids-unknown" />
                    <Label htmlFor="kids-unknown">{t("unknown")}</Label>
                  </div>
                </RadioGroup>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <Label>{t("energyLevel")}</Label>
                <RadioGroup
                  value={formData.energyLevel}
                  onValueChange={(value) => setFormData({ ...formData, energyLevel: value })}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="low" id="energy-low" />
                    <Label htmlFor="energy-low">{t("lowEnergy")}</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="moderate" id="energy-moderate" />
                    <Label htmlFor="energy-moderate">{t("moderateEnergy")}</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="high" id="energy-high" />
                    <Label htmlFor="energy-high">{t("highEnergy")}</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label>{t("socialLevel")}</Label>
                <RadioGroup
                  value={formData.socialLevel}
                  onValueChange={(value) => setFormData({ ...formData, socialLevel: value })}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="shy" id="social-shy" />
                    <Label htmlFor="social-shy">{t("shy")}</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="friendly" id="social-friendly" />
                    <Label htmlFor="social-friendly">{t("friendly")}</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="outgoing" id="social-outgoing" />
                    <Label htmlFor="social-outgoing">{t("outgoing")}</Label>
                  </div>
                </RadioGroup>
              </div>
            </div>

            <div className="space-y-3">
              <Label>{t("litterTrained")}</Label>
              <RadioGroup
                value={formData.litterTrained}
                onValueChange={(value) => setFormData({ ...formData, litterTrained: value })}
                className="flex flex-row space-x-6"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="yes" id="litter-yes" />
                  <Label htmlFor="litter-yes">{t("yes")}</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="no" id="litter-no" />
                  <Label htmlFor="litter-no">{t("no")}</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="training" id="litter-training" />
                  <Label htmlFor="litter-training">{t("inTraining")}</Label>
                </div>
              </RadioGroup>
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="rescueDate">{t("rescueDate")}</Label>
                <Input
                  id="rescueDate"
                  type="date"
                  value={formData.rescueDate}
                  onChange={(e) => setFormData({ ...formData, rescueDate: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="rescueLocation">{t("rescueLocation")}</Label>
                <Input
                  id="rescueLocation"
                  placeholder="e.g., Wan Chai, Hong Kong"
                  value={formData.rescueLocation}
                  onChange={(e) => setFormData({ ...formData, rescueLocation: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="rescueStory">{t("rescueStory")}</Label>
              <Textarea
                id="rescueStory"
                placeholder={t("tellTheStory")}
                value={formData.rescueStory}
                onChange={(e) => setFormData({ ...formData, rescueStory: e.target.value })}
                className="min-h-[120px]"
                required
              />
            </div>

            <div className="space-y-3">
              <Label>{t("previousOwnerStatus")}</Label>
              <RadioGroup
                value={formData.previousOwner}
                onValueChange={(value) => setFormData({ ...formData, previousOwner: value })}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="stray" id="owner-stray" />
                  <Label htmlFor="owner-stray">{t("stray")}</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="surrendered" id="owner-surrendered" />
                  <Label htmlFor="owner-surrendered">{t("ownerSurrender")}</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="abandoned" id="owner-abandoned" />
                  <Label htmlFor="owner-abandoned">{t("abandoned")}</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="returned" id="owner-returned" />
                  <Label htmlFor="owner-returned">{t("returned")}</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label htmlFor="reasonForRescue">{t("reasonForRescue")}</Label>
              <Textarea
                id="reasonForRescue"
                placeholder={t("whatCircumstances")}
                value={formData.reasonForRescue}
                onChange={(e) => setFormData({ ...formData, reasonForRescue: e.target.value })}
                className="min-h-[80px]"
              />
            </div>
          </div>
        )

      case 5:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="adoptionFee">{t("adoptionFee")}</Label>
                <Input
                  id="adoptionFee"
                  type="number"
                  placeholder="800"
                  value={formData.adoptionFee}
                  onChange={(e) => setFormData({ ...formData, adoptionFee: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="availableFrom">{t("availableFrom")}</Label>
                <Input
                  id="availableFrom"
                  type="date"
                  value={formData.availableFrom}
                  onChange={(e) => setFormData({ ...formData, availableFrom: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="specialRequirements">{t("specialRequirements")}</Label>
              <Textarea
                id="specialRequirements"
                placeholder={t("anySpecialRequirements")}
                value={formData.specialRequirements}
                onChange={(e) => setFormData({ ...formData, specialRequirements: e.target.value })}
                className="min-h-[80px]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="idealHome">{t("idealHomeDescription")}</Label>
              <Textarea
                id="idealHome"
                placeholder={t("describeIdealHome")}
                value={formData.idealHome}
                onChange={(e) => setFormData({ ...formData, idealHome: e.target.value })}
                className="min-h-[100px]"
              />
            </div>

            <div className="space-y-3">
              <Label>{t("catPhotos")}</Label>
              <div className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg p-8 text-center">
                <Camera className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                <p className="text-slate-600 dark:text-slate-400 mb-4">{t("uploadPhotos")}</p>
                <Button variant="outline" className="mb-2 bg-transparent">
                  <Upload className="w-4 h-4 mr-2" />
                  {t("choosePhotos")}
                </Button>
                <p className="text-xs text-slate-500">{t("supportedFormats")}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="status">{t("adoptionStatus")}</Label>
                <Select defaultValue="available" onValueChange={(value) => setFormData({ ...formData, status: value })}>
                  <SelectTrigger id="status">
                    <SelectValue placeholder={t("selectStatus")} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="available">{t("availableForAdoption")}</SelectItem>
                    <SelectItem value="pending">{t("pendingAdoption")}</SelectItem>
                    <SelectItem value="adopted">{t("adopted")}</SelectItem>
                    <SelectItem value="foster">{t("inFosterCare")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        )
    }
  }

  const stepTitles = [
    t("basicInformation"),
    t("healthMedical"),
    t("personalityBehavior"),
    t("rescueStory"),
    t("adoptionDetails"),
  ]

  const stepIcons = [Heart, Stethoscope, Smile, BookOpen, Home]

  return (
    <div className="flex min-h-screen w-full">
      <NgoSidebar />
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <h1 className="text-xl font-semibold">{t("cats.new.title")}</h1>
          <div className="ml-auto flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </header>
        <main className="flex flex-1 flex-col gap-8 p-4 md:p-8">
          <Card className="w-full max-w-3xl mx-auto">
            <CardHeader>
              <CardTitle>{t("cats.new.title")}</CardTitle>
              <CardDescription>Enter the details for the new cat profile.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <Alert className="border-red-200 bg-red-50 text-red-800">
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                {renderStep()}

                <div className="flex justify-between pt-6 border-t border-slate-200 dark:border-slate-700">
                  {currentStep > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setCurrentStep(currentStep - 1)}
                      className="px-6"
                    >
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      {t("previous")}
                    </Button>
                  )}

                  <Button
                    type="submit"
                    disabled={isLoading}
                    className={`px-8 bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white ${
                      currentStep === 1 ? "ml-auto" : ""
                    }`}
                  >
                    {isLoading ? (
                      <div className="flex items-center">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        {currentStep === 5 ? t("creatingProfile") : t("processing")}
                      </div>
                    ) : (
                      <>
                        {currentStep === 5 ? (
                          <>
                            <Save className="w-4 h-4 mr-2" />
                            {t("createCatProfile")}
                          </>
                        ) : (
                          <>
                            {t("continue")}
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </>
                        )}
                      </>
                    )}
                  </Button>
                </div>
              </form>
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
