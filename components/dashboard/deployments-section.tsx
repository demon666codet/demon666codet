import { GitBranch, CheckCircle2, XCircle, Loader2, Clock } from "lucide-react"
import { deployments, type DeployStatus } from "@/lib/data"

const statusConfig: Record<
  DeployStatus,
  { text: string; className: string; icon: typeof CheckCircle2 }
> = {
  success: { text: "Успешен", className: "text-primary", icon: CheckCircle2 },
  building: { text: "Изгражда се", className: "text-chart-3", icon: Loader2 },
  failed: { text: "Неуспешен", className: "text-destructive", icon: XCircle },
}

export function DeploymentsSection() {
  return (
    <section className="rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <h2 className="text-base font-semibold">Деплойменти</h2>
        <span className="text-xs text-muted-foreground">Cloudflare Pages</span>
      </div>
      <ul className="divide-y divide-border">
        {deployments.map((d) => {
          const cfg = statusConfig[d.status]
          return (
            <li key={d.id} className="flex items-center gap-3 px-5 py-3.5">
              <cfg.icon
                className={`h-5 w-5 shrink-0 ${cfg.className} ${
                  d.status === "building" ? "animate-spin" : ""
                }`}
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{d.commit}</p>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="font-mono">{d.project}</span>
                  <span className="inline-flex items-center gap-1">
                    <GitBranch className="h-3 w-3" />
                    {d.branch}
                  </span>
                </div>
              </div>
              <div className="hidden shrink-0 whitespace-nowrap text-right sm:block">
                <p className={`text-xs font-medium ${cfg.className}`}>
                  {cfg.text}
                </p>
                <p className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {d.time}
                </p>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
