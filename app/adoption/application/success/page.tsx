"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckCircle } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

export default function ApplicationSuccessPage() {
  const { t } = useLanguage()

  return (
    <div className="flex min-h-[60vh] items-center justify-center p-4">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <CheckCircle className="mx-auto h-16 w-16 text-green-500" />
          <CardTitle className="mt-4 text-2xl font-bold">{t("adoption.success.title")}</CardTitle>
          <CardDescription>{t("adoption.success.description")}</CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <Link href="/adoption">{t("adoption.success.backButton")}</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
