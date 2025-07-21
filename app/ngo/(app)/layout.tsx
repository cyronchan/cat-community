import type React from "react"
import { cookies } from "next/headers"
import { NgoLayoutClient } from "./layout-client"

export default async function NgoLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const cookieStore = cookies()
  const defaultOpen = cookieStore.get("sidebar:state")?.value === "true"

  return <NgoLayoutClient defaultOpen={defaultOpen}>{children}</NgoLayoutClient>
}
