import type { ServiceStatus } from "../_data/projects";

export interface ServiceData {
  version: string;
  uptime: string;
  status: ServiceStatus;
}

export type StatusMap = Record<string, ServiceData>;

export async function fetchServiceStatuses(): Promise<StatusMap> {
  const url = process.env.STATUS_API_URL;
  if (!url) return {};

  try {
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) return {};
    return (await res.json()) as StatusMap;
  } catch {
    return {};
  }
}
