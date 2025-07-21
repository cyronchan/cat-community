"use client"

import type * as React from "react"
import {
  AudioWaveform,
  BookOpen,
  Bot,
  Command,
  Frame,
  GalleryVerticalEnd,
  Map,
  PieChart,
  Settings2,
  SquareTerminal,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavProjects } from "@/components/nav-projects"
import { NavUser } from "@/components/nav-user"
import { TeamSwitcher } from "@/components/team-switcher"
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarRail } from "@/components/ui/sidebar"

// This is sample data.
const data = {
  user: {
    name: "Cat Lover",
    email: "cat@example.com",
    avatar: "/placeholder.svg?height=32&width=32&text=CL",
  },
  teams: [
    {
      name: "CatLife Community",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
    {
      name: "Cat Rescue HK",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      name: "Feline Friends",
      logo: Command,
      plan: "Free",
    },
  ],
  navMain: [
    {
      title: "Health & Care",
      url: "#",
      icon: SquareTerminal,
      isActive: true,
      items: [
        {
          title: "Health Dashboard",
          url: "/health",
        },
        {
          title: "AI Assistant",
          url: "/health/ai-assistant",
        },
        {
          title: "Health Journey",
          url: "/health/journey",
        },
      ],
    },
    {
      title: "Community",
      url: "#",
      icon: Bot,
      items: [
        {
          title: "Feed",
          url: "/community",
        },
        {
          title: "Groups",
          url: "/community/groups",
        },
        {
          title: "Events",
          url: "/community/events",
        },
      ],
    },
    {
      title: "Adoption",
      url: "#",
      icon: BookOpen,
      items: [
        {
          title: "Browse Cats",
          url: "/adoption",
        },
        {
          title: "My Applications",
          url: "/adoption/applications",
        },
        {
          title: "Favorites",
          url: "/adoption/favorites",
        },
      ],
    },
    {
      title: "Settings",
      url: "#",
      icon: Settings2,
      items: [
        {
          title: "General",
          url: "/settings",
        },
        {
          title: "Team",
          url: "/settings/team",
        },
        {
          title: "Billing",
          url: "/settings/billing",
        },
        {
          title: "Limits",
          url: "/settings/limits",
        },
      ],
    },
  ],
  projects: [
    {
      name: "My Cat Profile",
      url: "/profile",
      icon: Frame,
    },
    {
      name: "Health Records",
      url: "/health/records",
      icon: PieChart,
    },
    {
      name: "Local Vets",
      url: "/vets",
      icon: Map,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavProjects projects={data.projects} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
