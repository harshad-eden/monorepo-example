import type { DemoUser } from "./types";

export const demoUsers: DemoUser[] = [
  {
    id: "admin",
    name: "Aria Patel",
    email: "admin@insureco.dev",
    password: "demo123",
    role: "Platform Admin",
    team: "Cloud Governance",
    access: ["underwriter", "product-config", "sales-portal", "broker-portal"],
  },
  {
    id: "uw-lead",
    name: "Noah Williams",
    email: "underwriter@insureco.dev",
    password: "demo123",
    role: "Senior Underwriter",
    team: "Commercial Lines",
    access: ["underwriter", "product-config"],
  },
  {
    id: "sales-lead",
    name: "Sophia Chen",
    email: "sales@insureco.dev",
    password: "demo123",
    role: "Sales Director",
    team: "Field Distribution",
    access: ["sales-portal", "broker-portal"],
  },
  {
    id: "broker-analyst",
    name: "Mason Rivera",
    email: "broker@insureco.dev",
    password: "demo123",
    role: "Broker Analyst",
    team: "Broker Success",
    access: ["broker-portal"],
  },
];
