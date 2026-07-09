import { Lock, LockOpen } from "lucide-react"
import { domains, type DomainStatus } from "@/lib/data"
import { StatusBadge } from "./status-badge"

const statusLabel: Record<
  DomainStatus,
  { text: string; variant: "success" | "building" | "error" }
> = {
  active: { text: "Активен", variant: "success" },
  pending: { text: "Изчаква DNS", variant: "building" },
  error: { text: "Грешка", variant: "error" },
}

export function DomainsSection() {
  return (
    <section className="rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <h2 className="text-base font-semibold">Домейни</h2>
        <a href="#" className="text-sm text-primary hover:underline">
          Управление
        </a>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs text-muted-foreground">
              <th className="px-5 py-3 font-medium">Домейн</th>
              <th className="px-5 py-3 font-medium">Магазин</th>
              <th className="px-5 py-3 font-medium">SSL</th>
              <th className="px-5 py-3 font-medium">Изтича</th>
              <th className="px-5 py-3 font-medium">Статус</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {domains.map((domain) => {
              const label = statusLabel[domain.status]
              return (
                <tr key={domain.id}>
                  <td className="px-5 py-3 font-medium">{domain.name}</td>
                  <td className="px-5 py-3 text-muted-foreground">
                    {domain.store}
                  </td>
                  <td className="px-5 py-3">
                    {domain.ssl ? (
                      <span className="inline-flex items-center gap-1 text-primary">
                        <Lock className="h-3.5 w-3.5" />
                        Активен
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-muted-foreground">
                        <LockOpen className="h-3.5 w-3.5" />
                        Изчаква
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">
                    {domain.expiresAt}
                  </td>
                  <td className="px-5 py-3">
                    <StatusBadge variant={label.variant}>
                      {label.text}
                    </StatusBadge>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}
