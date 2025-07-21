import type React from "react"
import { cookies } from "next/headers"
import { LayoutClient } from "./layout-client"

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const cookieStore = await cookies()
  const defaultOpen = cookieStore.get("sidebar:state")?.value === "true"

  return <LayoutClient defaultOpen={defaultOpen}>{children}</LayoutClient>
}
