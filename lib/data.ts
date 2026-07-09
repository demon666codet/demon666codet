export type StoreStatus = "active" | "building" | "paused"
export type DomainStatus = "active" | "pending" | "error"
export type DeployStatus = "success" | "building" | "failed"

export type Store = {
  id: string
  name: string
  domain: string
  status: StoreStatus
  visitors: number
  orders: number
  updatedAt: string
}

export type Domain = {
  id: string
  name: string
  store: string
  status: DomainStatus
  provider: string
  ssl: boolean
  expiresAt: string
}

export type Deployment = {
  id: string
  project: string
  status: DeployStatus
  branch: string
  commit: string
  duration: string
  time: string
}

export const stores: Store[] = [
  {
    id: "1",
    name: "BulProHost Shop",
    domain: "bulprohost.shop",
    status: "active",
    visitors: 4820,
    orders: 132,
    updatedAt: "преди 2 часа",
  },
  {
    id: "2",
    name: "Onlinehub Demo",
    domain: "onlinehub.host",
    status: "building",
    visitors: 1290,
    orders: 38,
    updatedAt: "преди 11 минути",
  },
]

export const domains: Domain[] = [
  {
    id: "1",
    name: "bulprohost.shop",
    store: "BulProHost Shop",
    status: "active",
    provider: "Cloudflare",
    ssl: true,
    expiresAt: "12.03.2027",
  },
  {
    id: "2",
    name: "onlinehub.host",
    store: "Onlinehub Demo",
    status: "pending",
    provider: "Cloudflare",
    ssl: false,
    expiresAt: "08.11.2026",
  },
  {
    id: "3",
    name: "www.bulprohost.shop",
    store: "BulProHost Shop",
    status: "active",
    provider: "Cloudflare",
    ssl: true,
    expiresAt: "12.03.2027",
  },
]

export const deployments: Deployment[] = [
  {
    id: "1",
    project: "onlinehub-host",
    status: "building",
    branch: "main",
    commit: "Добавяне на нова секция в каталога",
    duration: "—",
    time: "преди 1 минута",
  },
  {
    id: "2",
    project: "bulprohost-shop",
    status: "success",
    branch: "main",
    commit: "Оптимизация на изображения",
    duration: "42с",
    time: "преди 2 часа",
  },
  {
    id: "3",
    project: "bulprohost-shop",
    status: "failed",
    branch: "feature/checkout",
    commit: "Нов checkout flow",
    duration: "1м 08с",
    time: "преди 5 часа",
  },
  {
    id: "4",
    project: "onlinehub-host",
    status: "success",
    branch: "main",
    commit: "Първоначален деплой",
    duration: "55с",
    time: "вчера",
  },
]

export const storage = {
  usedGb: 12,
  totalGb: 50,
}
