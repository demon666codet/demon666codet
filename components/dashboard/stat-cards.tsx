import { Store, Globe, HardDrive, Rocket } from "lucide-react"
import { stores, domains, deployments, storage } from "@/lib/data"

const cards = [
  {
    label: "Активни магазини",
    value: String(stores.filter((s) => s.status === "active").length),
    sub: `${stores.length} общо`,
    icon: Store,
  },
  {
    label: "Домейни",
    value: String(domains.length),
    sub: `${domains.filter((d) => d.status === "active").length} активни`,
    icon: Globe,
  },
  {
    label: "Hosting Storage",
    value: `${storage.usedGb}GB`,
    sub: `от ${storage.totalGb}GB`,
    icon: HardDrive,
  },
  {
    label: "Деплойменти",
    value: String(deployments.length),
    sub: `${deployments.filter((d) => d.status === "building").length} в процес`,
    icon: Rocket,
  },
]

export function StatCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-xl border border-border bg-card p-5"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">{card.label}</span>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
              <card.icon className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 text-3xl font-semibold tracking-tight">
            {card.value}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">{card.sub}</p>
        </div>
      ))}
    </div>
  )
}
