"use client"

import type React from "react"

import { NgoSidebar } from "@/components/ngo-sidebar"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { Toaster } from "@/components/ui/sonner"
import { LanguageProvider } from "@/contexts/language-context"
import { ThemeProvider } from "@/components/theme-provider"

export function NgoLayoutClient({
  children,
  defaultOpen,
}: {
  children: React.ReactNode
  defaultOpen?: boolean
}) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <LanguageProvider>
        <SidebarProvider defaultOpen={defaultOpen}>
          <div className="flex min-h-screen">
            <NgoSidebar />
            <main className="flex-1">
              <header className="flex h-14 items-center justify-end border-b bg-background/95 p-4 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <SidebarTrigger />
              </header>
              {children}
            </main>
          </div>
          <Toaster />
        </SidebarProvider>
      </LanguageProvider>
    </ThemeProvider>
  )
}
