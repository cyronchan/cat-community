"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useLanguage } from "@/contexts/language-context"
import { LanguageSwitcher } from "@/components/language-switcher"
import { ThemeToggle } from "@/components/theme-toggle"

export default function NGOLoginPage() {
  const { t } = useLanguage()

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 dark:bg-gray-900 p-4">
      <div className="absolute top-4 right-4 flex gap-2">
        <LanguageSwitcher />
        <ThemeToggle />
      </div>
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold">{t("ngo.auth.login.title")}</CardTitle>
          <CardDescription>Enter your NGO credentials to access the dashboard.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="email">{t("ngo.auth.login.email_label")}</Label>
            <Input id="email" type="email" placeholder="contact@pawsitive.org" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">{t("ngo.auth.login.password_label")}</Label>
            <Input id="password" type="password" required />
          </div>
          <Button type="submit" className="w-full">
            {t("ngo.auth.login.login_button")}
          </Button>
          <div className="mt-4 text-center text-sm">
            {t("ngo.auth.login.no_account")}{" "}
            <Link href="/ngo/auth/register" className="underline">
              {t("ngo.auth.login.register_link")}
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
