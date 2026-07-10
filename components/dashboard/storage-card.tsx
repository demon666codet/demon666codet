import { HardDrive } from "lucide-react"
import { storage } from "@/lib/data"

const breakdown = [
  { label: "Медия / изображения", gb: 6.4, color: "bg-primary" },
  { label: "Бази данни", gb: 3.1, color: "bg-chart-2" },
  { label: "Статични файлове", gb: 2.5, color: "bg-chart-3" },
]

export function StorageCard() {
  const percent = Math.round((storage.usedGb / storage.totalGb) * 100)

  return (
    <section className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold">Hosting Storage</h2>
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
          <HardDrive className="h-4 w-4" />
        </div>
      </div>

      <div className="mt-4 flex items-baseline gap-1">
        <span className="text-3xl font-semibold tracking-tight">
          {storage.usedGb}GB
        </span>
        <span className="text-sm text-muted-foreground">
          / {storage.totalGb}GB
        </span>
      </div>

      <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full rounded-full bg-primary"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        {percent}% използвани · {storage.totalGb - storage.usedGb}GB свободни
      </p>

      <ul className="mt-5 space-y-3">
        {breakdown.map((item) => (
          <li
            key={item.label}
            className="flex items-center justify-between text-sm"
          >
            <span className="flex items-center gap-2 text-muted-foreground">
              <span className={`h-2.5 w-2.5 rounded-sm ${item.color}`} />
              {item.label}
            </span>
            <span className="font-medium">{item.gb}GB</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
