"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Eye, EyeOff, Heart, Mail, Lock, User, Phone } from "lucide-react"
import Link from "next/link"
import { CatDecorations } from "@/components/cat-decorations"
import { LanguageSwitcher } from "@/components/language-switcher"
import { useLanguage } from "@/contexts/language-context"

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const { t } = useLanguage()

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50 relative overflow-hidden">
      <CatDecorations />

      {/* Header */}
      <header className="relative z-10 flex justify-between items-center p-6">
        <Link href="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center">
            <Heart className="w-4 h-4 text-white" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
            CatLife
          </span>
        </Link>
        <LanguageSwitcher />
      </header>

      {/* Signup Form */}
      <div className="relative z-10 flex items-center justify-center min-h-[calc(100vh-120px)] px-6 py-8">
        <Card className="w-full max-w-md bg-white/90 backdrop-blur-sm border-0 shadow-2xl">
          <CardHeader className="text-center pb-6">
            <CardTitle className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
              {t("join_community")}
            </CardTitle>
            <CardDescription className="text-gray-600 text-lg">{t("sign_up_description")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-gray-700 font-medium">
                {t("full_name")}
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  id="fullName"
                  type="text"
                  placeholder={t("enter_full_name")}
                  className="pl-10 h-12 border-gray-200 focus:border-orange-400 focus:ring-orange-400 rounded-xl"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-700 font-medium">
                {t("email")}
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  id="email"
                  type="email"
                  placeholder={t("enter_email")}
                  className="pl-10 h-12 border-gray-200 focus:border-orange-400 focus:ring-orange-400 rounded-xl"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-gray-700 font-medium">
                {t("phone_number")}
              </Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  id="phone"
                  type="tel"
                  placeholder={t("enter_phone")}
                  className="pl-10 h-12 border-gray-200 focus:border-orange-400 focus:ring-orange-400 rounded-xl"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-700 font-medium">
                {t("password")}
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder={t("enter_password")}
                  className="pl-10 pr-10 h-12 border-gray-200 focus:border-orange-400 focus:ring-orange-400 rounded-xl"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  <span className="sr-only">{showPassword ? t("hide_password") : t("show_password")}</span>
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-gray-700 font-medium">
                {t("confirm_password")}
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder={t("confirm_password")}
                  className="pl-10 pr-10 h-12 border-gray-200 focus:border-orange-400 focus:ring-orange-400 rounded-xl"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  <span className="sr-only">{showConfirmPassword ? t("hide_password") : t("show_password")}</span>
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <Label className="text-gray-700 font-medium">{t("user_type")}</Label>
              <RadioGroup defaultValue="cat_parent" className="grid grid-cols-2 gap-2">
                <div className="flex items-center space-x-2 border rounded-lg p-3 hover:bg-orange-50 transition-colors">
                  <RadioGroupItem value="cat_parent" id="cat_parent" />
                  <Label htmlFor="cat_parent" className="text-sm cursor-pointer">
                    {t("cat_parent")}
                  </Label>
                </div>
                <div className="flex items-center space-x-2 border rounded-lg p-3 hover:bg-orange-50 transition-colors">
                  <RadioGroupItem value="potential_adopter" id="potential_adopter" />
                  <Label htmlFor="potential_adopter" className="text-sm cursor-pointer">
                    {t("potential_adopter")}
                  </Label>
                </div>
                <div className="flex items-center space-x-2 border rounded-lg p-3 hover:bg-orange-50 transition-colors">
                  <RadioGroupItem value="volunteer" id="volunteer" />
                  <Label htmlFor="volunteer" className="text-sm cursor-pointer">
                    {t("volunteer")}
                  </Label>
                </div>
                <div className="flex items-center space-x-2 border rounded-lg p-3 hover:bg-orange-50 transition-colors">
                  <RadioGroupItem value="veterinarian" id="veterinarian" />
                  <Label htmlFor="veterinarian" className="text-sm cursor-pointer">
                    {t("veterinarian")}
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <Button className="w-full h-12 bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
              {t("create_account")}
            </Button>

            <div className="text-center">
              <span className="text-gray-600">{t("have_account")} </span>
              <Link href="/auth/login" className="text-orange-600 hover:text-orange-700 font-semibold">
                {t("sign_in_here")}
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
