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
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Building2, Mail, Lock, Phone, MapPin, Users, ArrowLeft, FileText } from "lucide-react"
import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"

export default function NGORegisterPage() {
  const { t } = useLanguage()
  const [currentStep, setCurrentStep] = useState(1)
  const [ngoData, setNgoData] = useState({
    name: "",
    regNumber: "",
    type: "",
    established: "",
    email: "",
    phone: "",
    address: "",
    website: "",
    services: [] as string[],
    capacity: "",
    description: "",
    password: "",
    confirmPassword: "",
    terms: false,
  })
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const updateData = (field: string, value: string | boolean | string[]) => {
    setNgoData((prev) => ({ ...prev, [field]: value }))
  }

  const organizationTypes = [
    "Registered Charity",
    "Non-Profit Organization",
    "Animal Welfare Society",
    "Volunteer Group",
    "Government Agency",
    "Other",
  ]

  const serviceOptions = [
    "Cat Rescue & Rehabilitation",
    "Adoption Services",
    "Medical Care & Treatment",
    "Spay/Neuter Programs",
    "Foster Care Network",
    "Community Education",
    "Emergency Response",
    "Behavioral Training",
  ]

  const handleServiceToggle = (service: string) => {
    const currentServices = ngoData.services
    const newServices = currentServices.includes(service)
      ? currentServices.filter((s) => s !== service)
      : [...currentServices, service]
    updateData("services", newServices)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
      setIsLoading(false)
      return
    }

    if (ngoData.password !== ngoData.confirmPassword) {
      setError("Passwords do not match")
      setIsLoading(false)
      return
    }

    if (!ngoData.terms) {
      setError("You must agree to the terms and privacy policy.")
      setIsLoading(false)
      return
    }

    setTimeout(() => {
      window.location.href = "/ngo/auth/verification-pending"
    }, 2000)
  }

  const stepTitles = [
    t("ngo.register.steps.details"),
    t("ngo.register.steps.contact"),
    t("ngo.register.steps.services"),
    t("ngo.register.steps.account"),
  ]

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="orgName">{t("ngo.register.name")}</Label>
              <Input
                id="orgName"
                placeholder={t("ngo.register.namePlaceholder")}
                value={ngoData.name}
                onChange={(e) => updateData("name", e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="regNumber">{t("ngo.register.registrationNumber")}</Label>
              <Input
                id="regNumber"
                placeholder={t("ngo.register.registrationNumberPlaceholder")}
                value={ngoData.regNumber}
                onChange={(e) => updateData("regNumber", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="orgType">{t("ngo.register.type")}</Label>
              <Select value={ngoData.type} onValueChange={(value) => updateData("type", value)}>
                <SelectTrigger>
                  <SelectValue placeholder={t("ngo.register.selectType")} />
                </SelectTrigger>
                <SelectContent>
                  {organizationTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="established">{t("ngo.register.establishedYear")}</Label>
              <Input
                id="established"
                type="number"
                placeholder={t("ngo.register.establishedYearPlaceholder")}
                value={ngoData.established}
                onChange={(e) => updateData("established", e.target.value)}
              />
            </div>
          </div>
        )
      case 2:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">{t("ngo.register.email")}</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <Input
                  id="email"
                  type="email"
                  placeholder={t("ngo.register.emailPlaceholder")}
                  value={ngoData.email}
                  onChange={(e) => updateData("email", e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">{t("ngo.register.phone")}</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <Input
                  id="phone"
                  placeholder={t("ngo.register.phonePlaceholder")}
                  value={ngoData.phone}
                  onChange={(e) => updateData("phone", e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">{t("ngo.register.address")}</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 text-slate-400 w-5 h-5" />
                <Textarea
                  id="address"
                  placeholder={t("ngo.register.addressPlaceholder")}
                  value={ngoData.address}
                  onChange={(e) => updateData("address", e.target.value)}
                  className="pl-10 min-h-[80px]"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="website">{t("ngo.register.website")}</Label>
              <Input
                id="website"
                placeholder={t("ngo.register.websitePlaceholder")}
                value={ngoData.website}
                onChange={(e) => updateData("website", e.target.value)}
              />
            </div>
          </div>
        )
      case 3:
        return (
          <div className="space-y-6">
            <div className="space-y-3">
              <Label>{t("ngo.register.services")}</Label>
              <div className="grid grid-cols-1 gap-3">
                {serviceOptions.map((service) => (
                  <div key={service} className="flex items-center space-x-2">
                    <Checkbox
                      id={service}
                      checked={ngoData.services.includes(service)}
                      onCheckedChange={() => handleServiceToggle(service)}
                    />
                    <Label htmlFor={service} className="text-sm font-normal">
                      {service}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="capacity">{t("ngo.register.capacity")}</Label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <Input
                  id="capacity"
                  placeholder={t("ngo.register.capacityPlaceholder")}
                  value={ngoData.capacity}
                  onChange={(e) => updateData("capacity", e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">{t("ngo.register.description")}</Label>
              <Textarea
                id="description"
                placeholder={t("ngo.register.descriptionPlaceholder")}
                value={ngoData.description}
                onChange={(e) => updateData("description", e.target.value)}
                className="min-h-[120px]"
                required
              />
            </div>
          </div>
        )
      case 4:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="password">{t("ngo.register.password")}</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <Input
                  id="password"
                  type="password"
                  placeholder={t("ngo.register.createPassword")}
                  value={ngoData.password}
                  onChange={(e) => updateData("password", e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">{t("ngo.register.confirmPassword")}</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder={t("ngo.register.confirmPasswordPlaceholder")}
                  value={ngoData.confirmPassword}
                  onChange={(e) => updateData("confirmPassword", e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>
            <div className="flex items-start space-x-2 pt-4">
              <Checkbox
                id="terms"
                checked={ngoData.terms}
                onCheckedChange={(checked) => updateData("terms", checked as boolean)}
              />
              <Label htmlFor="terms" className="text-sm leading-relaxed">
                {t("ngo.register.agreeToTerms")}{" "}
                <Link href="/terms" className="text-green-600 hover:underline">
                  {t("ngo.register.termsOfService")}
                </Link>{" "}
                {t("ngo.register.and")}{" "}
                <Link href="/privacy" className="text-green-600 hover:underline">
                  {t("ngo.register.privacyPolicy")}
                </Link>
                {t("ngo.register.confirmation")}
              </Label>
            </div>
          </div>
        )
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-green-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <Link href="/" className="inline-flex items-center text-green-600 hover:text-green-700 mb-6 group">
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          {t("ngo.register.backToHome")}
        </Link>
        <Card className="border-0 shadow-2xl bg-white/95 dark:bg-slate-800/95 backdrop-blur">
          <CardHeader className="text-center pb-6">
            <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-green-500 to-blue-500 rounded-2xl flex items-center justify-center">
              <Building2 className="w-10 h-10 text-white" />
            </div>
            <CardTitle className="text-2xl font-bold text-slate-800 dark:text-white">
              {t("ngo.register.title")}
            </CardTitle>
            <CardDescription className="text-slate-600 dark:text-slate-300">
              {t("ngo.register.joinPlatform")}
            </CardDescription>
            <div className="flex justify-center mt-6">
              <div className="flex items-center space-x-2">
                {stepTitles.map((title, index) => (
                  <div key={index} className="flex items-center">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                        index + 1 <= currentStep ? "bg-green-500 text-white" : "bg-slate-200 text-slate-500"
                      }`}
                    >
                      {index + 1}
                    </div>
                    {index < stepTitles.length - 1 && (
                      <div className={`w-8 h-0.5 mx-2 ${index + 1 < currentStep ? "bg-green-500" : "bg-slate-200"}`} />
                    )}
                  </div>
                ))}
              </div>
            </div>
            <p className="text-sm text-slate-500 mt-2">
              {t("ngo.register.step")} {currentStep} {t("ngo.register.of")} {stepTitles.length}:{" "}
              {stepTitles[currentStep - 1]}
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              {renderStep()}
              <div className="flex justify-between pt-6">
                {currentStep > 1 && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setCurrentStep(currentStep - 1)}
                    className="px-6"
                  >
                    {t("ngo.register.previous")}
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
                      {currentStep === 4 ? t("ngo.register.registering") : t("ngo.register.processing")}
                    </div>
                  ) : currentStep === 4 ? (
                    t("ngo.register.completeRegistration")
                  ) : (
                    t("ngo.register.continue")
                  )}
                </Button>
              </div>
            </form>
            {currentStep === 1 && (
              <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-600 text-center">
                <p className="text-slate-600 dark:text-slate-400">
                  {t("ngo.register.alreadyRegistered")}{" "}
                  <Link href="/ngo/auth/login" className="text-green-600 hover:text-green-700 font-semibold">
                    {t("ngo.register.signIn")}
                  </Link>
                </p>
              </div>
            )}
          </CardContent>
        </Card>
        <Card className="mt-6 border-0 bg-blue-50 dark:bg-blue-900/20">
          <CardContent className="p-4">
            <div className="flex items-start space-x-3">
              <FileText className="w-5 h-5 text-blue-600 mt-0.5" />
              <div className="text-sm text-blue-700 dark:text-blue-300">
                <p className="font-semibold mb-1">{t("ngo.register.verificationProcess")}</p>
                <p>{t("ngo.register.allRegistrations")}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
