"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { CheckCircle, Heart, Home, Users, FileText } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"
import { useLanguage } from "@/contexts/language-context"

export default function AdoptionApplicationPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const catId = searchParams.get("catId") || "unknown"
  const { t } = useLanguage()

  const [currentStep, setCurrentStep] = useState(1)
  const [applicationData, setApplicationData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    occupation: "",
    housingType: "",
    ownRent: "",
    landlordPermission: "",
    householdSize: "",
    hasChildren: "",
    childrenAges: "",
    hasOtherPets: false,
    otherPetsDetails: "",
    whyAdopt: "",
    experience: "",
    timeCommitment: "",
    budget: "",
    vetPlan: "",
    emergencyPlan: "",
    vacationPlan: "",
    vetReference: "",
    personalReference: "",
    agreements: [] as string[],
  })

  const steps = [
    { number: 1, title: t("adoption.application.steps.personal"), icon: Users },
    { number: 2, title: t("adoption.application.steps.living"), icon: Home },
    { number: 3, title: t("adoption.application.steps.preferences"), icon: Heart },
    { number: 4, title: t("adoption.application.steps.care"), icon: FileText },
    { number: 5, title: t("adoption.application.steps.review"), icon: CheckCircle },
  ]

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = () => {
    router.push("/adoption/application/success")
  }

  const updateData = (field: string, value: string | string[] | boolean) => {
    setApplicationData({ ...applicationData, [field]: value })
  }

  const toggleAgreement = (agreement: string) => {
    const current = applicationData.agreements
    if (current.includes(agreement)) {
      updateData(
        "agreements",
        current.filter((a) => a !== agreement),
      )
    } else {
      updateData("agreements", [...current, agreement])
    }
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-2">
          {t("adoption.application.title", { catId })}
          <span className="inline-block ml-2 cat-wiggle">📋</span>
        </h1>
        <p className="text-slate-600 dark:text-slate-300 text-lg">
          {t("adoption.application.subtitle")}
          <span className="inline-block ml-2 purr-pulse">💕</span>
        </p>
      </div>

      <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur border-0 shadow-lg">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center">
                <div className={`flex items-center gap-3 ${index < steps.length - 1 ? "flex-1" : ""}`}>
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                      currentStep >= step.number
                        ? "cat-gradient-pink text-white"
                        : "bg-slate-200 dark:bg-slate-700 text-slate-500"
                    }`}
                  >
                    <step.icon className="w-5 h-5" />
                  </div>
                  <div className="hidden md:block">
                    <p
                      className={`text-sm font-medium ${
                        currentStep >= step.number ? "text-slate-800 dark:text-white" : "text-slate-500"
                      }`}
                    >
                      {t("adoption.application.step", { currentStep: step.number, totalSteps: steps.length })}
                    </p>
                    <p
                      className={`text-xs ${
                        currentStep >= step.number ? "text-slate-600 dark:text-slate-400" : "text-slate-400"
                      }`}
                    >
                      {step.title}
                    </p>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`hidden md:block flex-1 h-0.5 mx-4 ${
                      currentStep > step.number ? "bg-pink-400" : "bg-slate-200 dark:bg-slate-700"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="text-slate-800 dark:text-white">{steps[currentStep - 1].title}</CardTitle>
          <CardDescription>{t("adoption.application.step", { currentStep, totalSteps: steps.length })}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {currentStep === 1 && (
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">{t("adoption.application.fullName.label")}</Label>
                  <Input
                    id="fullName"
                    placeholder={t("adoption.application.fullName.placeholder")}
                    value={applicationData.fullName}
                    onChange={(e) => updateData("fullName", e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">{t("adoption.application.email.label")}</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder={t("adoption.application.email.placeholder")}
                    value={applicationData.email}
                    onChange={(e) => updateData("email", e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">{t("adoption.application.phone.label")}</Label>
                  <Input
                    id="phone"
                    placeholder={t("adoption.application.phone.placeholder")}
                    value={applicationData.phone}
                    onChange={(e) => updateData("phone", e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">{t("adoption.application.address.label")}</Label>
                  <Textarea
                    id="address"
                    placeholder={t("adoption.application.address.placeholder")}
                    value={applicationData.address}
                    onChange={(e) => updateData("address", e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="occupation">{t("adoption.application.occupation.label")}</Label>
                <Input
                  id="occupation"
                  placeholder={t("adoption.application.occupation.placeholder")}
                  value={applicationData.occupation}
                  onChange={(e) => updateData("occupation", e.target.value)}
                  required
                />
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="space-y-4">
                <Label>{t("adoption.application.housingType.label")}</Label>
                <RadioGroup
                  value={applicationData.housingType}
                  onValueChange={(value) => updateData("housingType", value)}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="apartment" id="apartment" />
                    <Label htmlFor="apartment">{t("adoption.application.housingType.apartment")}</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="house" id="house" />
                    <Label htmlFor="house">{t("adoption.application.housingType.house")}</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="condo" id="condo" />
                    <Label htmlFor="condo">{t("adoption.application.housingType.condo")}</Label>
                  </div>
                </RadioGroup>
              </div>
              <div className="space-y-4">
                <Label>{t("adoption.application.ownRent.label")}</Label>
                <RadioGroup value={applicationData.ownRent} onValueChange={(value) => updateData("ownRent", value)}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="own" id="own" />
                    <Label htmlFor="own">{t("adoption.application.ownRent.own")}</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="rent" id="rent" />
                    <Label htmlFor="rent">{t("adoption.application.ownRent.rent")}</Label>
                  </div>
                </RadioGroup>
              </div>
              {applicationData.ownRent === "rent" && (
                <div className="space-y-2">
                  <Label htmlFor="landlordPermission">{t("adoption.application.landlordPermission.label")}</Label>
                  <Select
                    value={applicationData.landlordPermission}
                    onValueChange={(value) => updateData("landlordPermission", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={t("adoption.application.landlordPermission.placeholder")} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="yes">{t("adoption.application.landlordPermission.written")}</SelectItem>
                      <SelectItem value="verbal">{t("adoption.application.landlordPermission.verbal")}</SelectItem>
                      <SelectItem value="no">{t("adoption.application.landlordPermission.no")}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="householdSize">{t("adoption.application.householdSize.label")}</Label>
                  <Input
                    id="householdSize"
                    type="number"
                    placeholder={t("adoption.application.householdSize.placeholder")}
                    value={applicationData.householdSize}
                    onChange={(e) => updateData("householdSize", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hasChildren">{t("adoption.application.hasChildren.label")}</Label>
                  <Select
                    value={applicationData.hasChildren}
                    onValueChange={(value) => updateData("hasChildren", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={t("adoption.application.hasChildren.placeholder")} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="yes">{t("adoption.application.hasChildren.yes")}</SelectItem>
                      <SelectItem value="no">{t("adoption.application.hasChildren.no")}</SelectItem>
                      <SelectItem value="planning">{t("adoption.application.hasChildren.planning")}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              {applicationData.hasChildren === "yes" && (
                <div className="space-y-2">
                  <Label htmlFor="childrenAges">{t("adoption.application.childrenAges.label")}</Label>
                  <Input
                    id="childrenAges"
                    placeholder={t("adoption.application.childrenAges.placeholder")}
                    value={applicationData.childrenAges}
                    onChange={(e) => updateData("childrenAges", e.target.value)}
                  />
                </div>
              )}
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="hasOtherPets"
                  checked={applicationData.hasOtherPets}
                  onCheckedChange={(checked) => updateData("hasOtherPets", checked as boolean)}
                />
                <Label htmlFor="hasOtherPets">{t("adoption.application.hasOtherPets.label")}</Label>
              </div>
              {applicationData.hasOtherPets && (
                <div className="grid gap-2">
                  <Label htmlFor="otherPetsDetails">{t("adoption.application.otherPetsDetails.label")}</Label>
                  <Textarea
                    id="otherPetsDetails"
                    value={applicationData.otherPetsDetails}
                    onChange={(e) => updateData("otherPetsDetails", e.target.value)}
                  />
                </div>
              )}
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="whyAdopt">{t("adoption.application.whyAdopt.label")}</Label>
                <Textarea
                  id="whyAdopt"
                  placeholder={t("adoption.application.whyAdopt.placeholder")}
                  value={applicationData.whyAdopt}
                  onChange={(e) => updateData("whyAdopt", e.target.value)}
                  rows={4}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="experience">{t("adoption.application.experience.label")}</Label>
                <Select value={applicationData.experience} onValueChange={(value) => updateData("experience", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder={t("adoption.application.experience.placeholder")} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="first-time">{t("adoption.application.experience.firstTime")}</SelectItem>
                    <SelectItem value="some">{t("adoption.application.experience.some")}</SelectItem>
                    <SelectItem value="experienced">{t("adoption.application.experience.experienced")}</SelectItem>
                    <SelectItem value="professional">{t("adoption.application.experience.professional")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="timeCommitment">{t("adoption.application.timeCommitment.label")}</Label>
                <Select
                  value={applicationData.timeCommitment}
                  onValueChange={(value) => updateData("timeCommitment", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder={t("adoption.application.timeCommitment.placeholder")} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1-2">{t("adoption.application.timeCommitment.1-2")}</SelectItem>
                    <SelectItem value="3-4">{t("adoption.application.timeCommitment.3-4")}</SelectItem>
                    <SelectItem value="5-6">{t("adoption.application.timeCommitment.5-6")}</SelectItem>
                    <SelectItem value="full-time">{t("adoption.application.timeCommitment.fullTime")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="budget">{t("adoption.application.budget.label")}</Label>
                <Select value={applicationData.budget} onValueChange={(value) => updateData("budget", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder={t("adoption.application.budget.placeholder")} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="500-1000">{t("adoption.application.budget.500-1000")}</SelectItem>
                    <SelectItem value="1000-2000">{t("adoption.application.budget.1000-2000")}</SelectItem>
                    <SelectItem value="2000-3000">{t("adoption.application.budget.2000-3000")}</SelectItem>
                    <SelectItem value="3000+">{t("adoption.application.budget.3000+")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="vetPlan">{t("adoption.application.vetPlan.label")}</Label>
                <Textarea
                  id="vetPlan"
                  placeholder={t("adoption.application.vetPlan.placeholder")}
                  value={applicationData.vetPlan}
                  onChange={(e) => updateData("vetPlan", e.target.value)}
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="emergencyPlan">{t("adoption.application.emergencyPlan.label")}</Label>
                <Textarea
                  id="emergencyPlan"
                  placeholder={t("adoption.application.emergencyPlan.placeholder")}
                  value={applicationData.emergencyPlan}
                  onChange={(e) => updateData("emergencyPlan", e.target.value)}
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="vacationPlan">{t("adoption.application.vacationPlan.label")}</Label>
                <Textarea
                  id="vacationPlan"
                  placeholder={t("adoption.application.vacationPlan.placeholder")}
                  value={applicationData.vacationPlan}
                  onChange={(e) => updateData("vacationPlan", e.target.value)}
                  rows={3}
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="vetReference">{t("adoption.application.vetReference.label")}</Label>
                  <Input
                    id="vetReference"
                    placeholder={t("adoption.application.vetReference.placeholder")}
                    value={applicationData.vetReference}
                    onChange={(e) => updateData("vetReference", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="personalReference">{t("adoption.application.personalReference.label")}</Label>
                  <Input
                    id="personalReference"
                    placeholder={t("adoption.application.personalReference.placeholder")}
                    value={applicationData.personalReference}
                    onChange={(e) => updateData("personalReference", e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {currentStep === 5 && (
            <div className="space-y-6">
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
                <h3 className="font-semibold text-blue-800 dark:text-blue-300 mb-4">
                  {t("adoption.application.summary.title")}
                </h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p>
                      <strong>{t("adoption.application.summary.name")}</strong> {applicationData.fullName}
                    </p>
                    <p>
                      <strong>{t("adoption.application.summary.email")}</strong> {applicationData.email}
                    </p>
                    <p>
                      <strong>{t("adoption.application.summary.address")}</strong> {applicationData.address}
                    </p>
                    <p>
                      <strong>{t("adoption.application.summary.housing")}</strong> {applicationData.housingType} (
                      {applicationData.ownRent})
                    </p>
                  </div>
                  <div>
                    <p>
                      <strong>{t("adoption.application.summary.experience")}</strong> {applicationData.experience}
                    </p>
                    <p>
                      <strong>{t("adoption.application.summary.timeCommitment")}</strong>{" "}
                      {applicationData.timeCommitment}
                    </p>
                    <p>
                      <strong>{t("adoption.application.summary.budget")}</strong> HK${applicationData.budget}
                    </p>
                    <p>
                      <strong>{t("adoption.application.summary.householdSize")}</strong> {applicationData.householdSize}
                    </p>
                    <p>
                      <strong>{t("adoption.application.summary.children")}</strong> {applicationData.hasChildren}
                    </p>
                    {applicationData.hasChildren === "yes" && (
                      <p>
                        <strong>{t("adoption.application.summary.childrenAges")}</strong> {applicationData.childrenAges}
                      </p>
                    )}
                    <p>
                      <strong>{t("adoption.application.summary.otherPets")}</strong>{" "}
                      {applicationData.hasOtherPets ? "Yes" : "No"}
                    </p>
                    {applicationData.hasOtherPets && (
                      <p>
                        <strong>{t("adoption.application.summary.petsDetails")}</strong>{" "}
                        {applicationData.otherPetsDetails}
                      </p>
                    )}
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <Label>{t("adoption.application.agreements.title")}</Label>
                {["commitment", "vetCare", "noDeclaw", "homeVisit", "return", "truthful"].map((key, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <Checkbox
                      id={`agreement-${index}`}
                      checked={applicationData.agreements.includes(key)}
                      onCheckedChange={() => toggleAgreement(key)}
                    />
                    <Label htmlFor={`agreement-${index}`} className="text-sm leading-relaxed">
                      {t(`adoption.application.agreements.${key}`)}
                    </Label>
                  </div>
                ))}
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-6 border border-green-200 dark:border-green-800">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 cat-gradient-green rounded-lg flex items-center justify-center">
                    <span className="text-white text-sm">🤖</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-green-800 dark:text-green-300 mb-1">
                      {t("adoption.application.aiAssistant.title")}
                    </h4>
                    <p className="text-sm text-green-700 dark:text-green-400">
                      {t("adoption.application.aiAssistant.description")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex justify-between pt-6 border-t border-slate-200 dark:border-slate-700">
        <Button variant="outline" onClick={handlePrevious} disabled={currentStep === 1} className="bg-transparent">
          {t("adoption.application.previousButton")}
        </Button>
        {currentStep < 5 ? (
          <Button onClick={handleNext} className="cat-button cat-gradient-pink text-white">
            {t("adoption.application.nextButton")}
          </Button>
        ) : (
          <Button
            onClick={handleSubmit}
            className="cat-button cat-gradient-pink text-white"
            disabled={applicationData.agreements.length < 6}
          >
            <Heart className="w-4 h-4 mr-2" />
            {t("adoption.application.submitButton")}
          </Button>
        )}
      </div>
    </div>
  )
}
