"use client"

import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Store,
  Globe,
  HardDrive,
  Rocket,
  Settings,
  CloudCog,
} from "lucide-react"

const nav = [
  { label: "Табло", icon: LayoutDashboard, active: true },
  { label: "Магазини", icon: Store },
  { label: "Домейни", icon: Globe },
  { label: "Хостинг", icon: HardDrive },
  { label: "Деплойменти", icon: Rocket },
  { label: "Настройки", icon: Settings },
]

export function Sidebar() {
  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-border bg-card lg:flex">
      <div className="flex h-16 items-center gap-2 border-b border-border px-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <CloudCog className="h-5 w-5" />
        </div>
        <span className="text-lg font-semibold tracking-tight">Onlinehub</span>
      </div>

      <nav className="flex flex-1 flex-col gap-1 p-3">
        {nav.map((item) => (
          <a
            key={item.label}
            href="#"
            aria-current={item.active ? "page" : undefined}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              item.active
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground",
            )}
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </a>
        ))}
      </nav>

      <div className="border-t border-border p-3">
        <div className="flex items-center gap-3 rounded-lg px-2 py-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-xs font-semibold">
            ИП
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">Иван Петров</p>
            <p className="truncate text-xs text-muted-foreground">Pro план</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
