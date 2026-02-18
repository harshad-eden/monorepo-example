import type { PortalDefinition, PortalId } from "./types";

export const APP_URLS = {
  console: "http://localhost:5173",
  underwriter: "http://localhost:5174",
  "product-config": "http://localhost:5175",
  "sales-portal": "http://localhost:5176",
  "broker-portal": "http://localhost:5177",
} as const;

export const portalCatalog: PortalDefinition[] = [
  {
    id: "underwriter",
    title: "Underwriter Workbench",
    summary: "Risk intake, referral decisions, and policy approval queue.",
    category: "Core",
    url: APP_URLS.underwriter,
    status: "Healthy",
    owner: "Risk Operations",
  },
  {
    id: "product-config",
    title: "Product Config Studio",
    summary: "Plan definitions, rating factors, and endorsement templates.",
    category: "Core",
    url: APP_URLS["product-config"],
    status: "Maintenance",
    owner: "Product Engineering",
  },
  {
    id: "sales-portal",
    title: "Sales Portal",
    summary: "Lead funnel, quote conversion, and producer scorecards.",
    category: "Distribution",
    url: APP_URLS["sales-portal"],
    status: "Healthy",
    owner: "Distribution",
  },
  {
    id: "broker-portal",
    title: "Broker Portal",
    summary: "Submission tracking, commission view, and account health.",
    category: "Distribution",
    url: APP_URLS["broker-portal"],
    status: "Degraded",
    owner: "Broker Success",
  },
];

export const portalMap: Record<PortalId, PortalDefinition> = portalCatalog.reduce(
  (accumulator, portal) => {
    accumulator[portal.id] = portal;
    return accumulator;
  },
  {} as Record<PortalId, PortalDefinition>,
);

export function getPortalById(portalId: PortalId): PortalDefinition {
  return portalMap[portalId];
}
