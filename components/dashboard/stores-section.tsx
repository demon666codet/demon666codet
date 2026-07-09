import { ExternalLink, ShoppingBag, Users } from "lucide-react"
import { stores, type StoreStatus } from "@/lib/data"
import { StatusBadge } from "./status-badge"

const statusLabel: Record<StoreStatus, { text: string; variant: "success" | "building" | "paused" }> = {
  active: { text: "Активен", variant: "success" },
  building: { text: "Изгражда се", variant: "building" },
  paused: { text: "На пауза", variant: "paused" },
}

export function StoresSection() {
  return (
    <section className="rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <h2 className="text-base font-semibold">Магазини</h2>
        <a href="#" className="text-sm text-primary hover:underline">
          Виж всички
        </a>
      </div>
      <ul className="divide-y divide-border">
        {stores.map((store) => {
          const label = statusLabel[store.status]
          return (
            <li
              key={store.id}
              className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                  <ShoppingBag className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="font-medium">{store.name}</p>
                  <a
                    href={`https://${store.domain}`}
                    className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
                  >
                    {store.domain}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="hidden text-right sm:block">
                  <p className="flex items-center justify-end gap-1 text-sm font-medium">
                    <Users className="h-3.5 w-3.5 text-muted-foreground" />
                    {store.visitors.toLocaleString("bg-BG")}
                  </p>
                  <p className="text-xs text-muted-foreground">посетители</p>
                </div>
                <div className="hidden text-right sm:block">
                  <p className="text-sm font-medium">{store.orders}</p>
                  <p className="text-xs text-muted-foreground">поръчки</p>
                </div>
                <StatusBadge variant={label.variant}>{label.text}</StatusBadge>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
