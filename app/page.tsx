import { Sidebar } from "@/components/dashboard/sidebar"
import { Topbar } from "@/components/dashboard/topbar"
import { StatCards } from "@/components/dashboard/stat-cards"
import { StoresSection } from "@/components/dashboard/stores-section"
import { DomainsSection } from "@/components/dashboard/domains-section"
import { DeploymentsSection } from "@/components/dashboard/deployments-section"
import { StorageCard } from "@/components/dashboard/storage-card"

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar />
        <main className="flex-1 space-y-6 p-4 md:p-6">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-balance">
              Табло
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Преглед на твоите магазини, домейни и хостинг.
            </p>
          </div>

          <StatCards />

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            <div className="space-y-6 xl:col-span-2">
              <StoresSection />
              <DomainsSection />
            </div>
            <div className="space-y-6">
              <StorageCard />
              <DeploymentsSection />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
