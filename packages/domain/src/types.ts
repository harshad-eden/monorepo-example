export type PortalId =
  | "underwriter"
  | "product-config"
  | "sales-portal"
  | "broker-portal";

export interface PortalDefinition {
  id: PortalId;
  title: string;
  summary: string;
  category: "Core" | "Distribution" | "Operations";
  url: string;
  status: "Healthy" | "Maintenance" | "Degraded";
  owner: string;
}

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  password: string;
  role: string;
  team: string;
  access: PortalId[];
}

export interface PortalMetric {
  label: string;
  value: string;
  trend: string;
}

export interface PortalTask {
  id: string;
  item: string;
  owner: string;
  status: "Queued" | "In Review" | "Blocked" | "Ready";
  updatedAt: string;
  priority: "High" | "Medium" | "Low";
}

export interface PortalDataset {
  metrics: PortalMetric[];
  highlights: string[];
  tasks: PortalTask[];
}

export interface AuthSession {
  userId: string;
  name: string;
  email: string;
  role: string;
  team: string;
  access: PortalId[];
  loggedInAt: string;
}
