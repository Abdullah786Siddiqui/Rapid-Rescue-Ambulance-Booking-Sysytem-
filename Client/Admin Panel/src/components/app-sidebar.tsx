"use client"

import * as React from "react"
import {
  AudioWaveform,
  BookOpen,
  Command,
  Frame,
  Zap,
  Map,
  Users ,
  PieChart,
  Settings2,
  LayoutDashboard,
  ShoppingBag,
} from "lucide-react";
import { NavMain } from "@/components/nav-main"
import { NavProjects } from "@/components/nav-projects"
import { NavUser } from "@/components/nav-user"
import { TeamSwitcher } from "@/components/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"

// This is sample data.
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: "Rapid Rescue",
      logo: Zap,
      plan: "Hospital",
    },
    {
      name: "Acme Corp.",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      name: "Evil Corp.",
      logo: Command,
      plan: "Free",
    },
  ],

 
  navMain: [
    {
      title: "Dashboard",
      url: "/",
      icon:    LayoutDashboard,
      isActive: true,
      
    },
   
    {
      title: "Drivers",
      url: "#",
      icon: ShoppingBag ,
      items: [
        {
          title: "Add Drivers",
          url: "addDriver",
        },
        {
          title: "Drivers List",
          url: "Driverlist",
        },
       
      ],
    },
    {
      title: "Ambulance",
      url: "#",
      icon: BookOpen,
      items: [
        {
          title: "Add Ambulance ",
          url: "addAmbulance",
        },
        {
          title: "Ambulance List",
          url: "Ambulancelist",
        },
       
      ],
    },
    {
      title: "Patient",
      url: "#",
      icon: Settings2,
      items: [
        {
          title: "Patient List",
          url: "Patientslist",
        },
      
      ],
    },
  ],
  // projects: [
  //   {
  //     name: "Design Engineering",
  //     url: "#",
  //     icon: Frame,
  //   },
  //   {
  //     name: "Sales & Marketing",
  //     url: "#",
  //     icon: PieChart,
  //   },
  //   {
  //     name: "Travel",
  //     url: "#",
  //     icon: Map,
  //   },
  // ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        {/* <NavProjects projects={data.projects} /> */}
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
