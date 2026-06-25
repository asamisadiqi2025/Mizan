"use client"

import * as React from "react"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { Building2, ChevronRightIcon, StoreIcon, } from "lucide-react"
import {
  LayoutDashboard,
  Store,
  Layers,
  Tags,
  Users,
  ShieldCheck,
  FileText,
  Receipt,
  Wallet,
  Zap,
  Gauge,
  TrendingDown,
  TrendingUp,
  Landmark,
  ArrowLeftRight,
  Package,
  DoorOpen,
  Crown,
  Coins,
  Banknote,
  FolderOpen,
  Bell,
  BarChart3,
  UserCog,
  KeyRound,
  History,
  Settings,
} from "lucide-react"
import Link from "next/link"

// This is sample data.
const data = {
  navMain: [
    {
      title: "اصلی",
      url: "#",
      items: [
        {
          title: "داشبورد",
          url: "/",
          icon: LayoutDashboard,
        },
      ],
    },

    {
      title: "املاک و مستاجرین",
      url: "#",
      items: [
        {
          title: "مکان‌ها / دکان‌ها",
          url: "/locations",
          icon: Store,
        },
        {
          title: "طبقات",
          url: "/floors",
          icon: Layers,
        },
        {
          title: "کتگوری دکان‌ها",
          url: "/shop-categories",
          icon: Tags,
        },
        {
          title: "مستاجرین",
          url: "/renters",
          icon: Users,
        },
        {
          title: "ضامن‌ها",
          url: "/guarantors",
          icon: ShieldCheck,
        },
        {
          title: "قراردادها",
          url: "/contracts",
          icon: FileText,
        },
      ],
    },

    {
      title: "مالی - کرایه",
      url: "#",
      items: [
        {
          title: "صورتحساب کرایه",
          url: "/rent-invoices",
          icon: Receipt,
        },
        {
          title: "پرداخت‌ها",
          url: "/payments",
          icon: Wallet,
        },
      ],
    },

    {
      title: "خدمات و مصارف",
      url: "#",
      items: [
        {
          title: "بل‌های خدماتی",
          url: "/utility-bills",
          icon: Zap,
        },
        {
          title: "میترخوانی",
          url: "/meter-readings",
          icon: Gauge,
        },
        {
          title: "مصارف مارکت",
          url: "/market-expenses",
          icon: TrendingDown,
        },
        {
          title: "عواید متفرقه",
          url: "/misc-income",
          icon: TrendingUp,
        },
      ],
    },

    {
      title: "حساب‌ها",
      url: "#",
      items: [
        {
          title: "بانک و صندوق",
          url: "/accounts",
          icon: Landmark,
        },
        {
          title: "تراکنش‌ها",
          url: "/account-transactions",
          icon: ArrowLeftRight,
        },
        {
          title: "دارایی‌های ثابت",
          url: "/fixed-assets",
          icon: Package,
        },
        {
          title: "تخلیه و تسویه",
          url: "/clearance-exits",
          icon: DoorOpen,
        },
      ],
    },

    {
      title: "سهامداران",
      url: "#",
      items: [
        {
          title: "سهامداران",
          url: "/shareholders",
          icon: Crown,
        },
        {
          title: "سرمایه‌گذاری‌ها",
          url: "/investments",
          icon: Coins,
        },
        {
          title: "برداشت‌ها",
          url: "/withdrawals",
          icon: Banknote,
        },
      ],
    },

    {
      title: "سیستم",
      url: "#",
      items: [
        {
          title: "اسناد و فایل‌ها",
          url: "/documents",
          icon: FolderOpen,
        },
        {
          title: "نوتیفیکیشن‌ها",
          url: "/notifications",
          icon: Bell,
        },
        {
          title: "گزارش‌ها",
          url: "/reports",
          icon: BarChart3,
        },
        {
          title: "کاربران",
          url: "/users",
          icon: UserCog,
        },
        {
          title: "نقش‌ها",
          url: "/roles",
          icon: ShieldCheck,
        },
        {
          title: "دسترسی‌ها",
          url: "/permissions",
          icon: KeyRound,
        },
        {
          title: "لاگ فعالیت‌ها",
          url: "/audit-logs",
          icon: History,
        },
        {
          title: "تنظیمات",
          url: "/settings",
          icon: Settings,
        },
      ],
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props} side="right">

      <SidebarHeader className="border-b border-sidebar-border p-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
            <Building2 className="h-5 w-5" />
          </div>
          <div className="min-w-0 group-data-[collapsible=icon]:hidden">
            <p className="truncate text-sm font-bold text-sidebar-foreground">گالریا</p>
            <p className="truncate text-[10px] text-sidebar-foreground/60">مدیریت کرایه و مالی</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent className="gap-0">
        {/* We create a collapsible SidebarGroup for each parent. */}
        {data.navMain.map((item) => (
          <Collapsible
            key={item.title}
            title={item.title}
            defaultOpen
            className="group/collapsible"
          >
            <SidebarGroup>
              <SidebarGroupLabel
                asChild
                className="group/label text-sm text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              >
                <CollapsibleTrigger>
                  {item.title}{" "}
                  <ChevronRightIcon 
                  className="mr-auto transition-transform group-data-[state=open]/collapsible:rotate-90" />
                </CollapsibleTrigger>
              </SidebarGroupLabel>
              <CollapsibleContent>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {item.items.map((item) => (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton asChild>
                          {/* <Link href={item.url} className="flex items-center gap-2">
                            {item.title}
                          </Link> */}
                          <Link
                            href={item.url}
                            className="flex items-center gap-2"
                          >
                            {item.icon && <item.icon className="h-4 w-4 shrink-0" />}

                            <span>{item.title}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </CollapsibleContent>
            </SidebarGroup>
          </Collapsible>
        ))}
      </SidebarContent>
      
      <SidebarRail />
    </Sidebar>
  )
}
