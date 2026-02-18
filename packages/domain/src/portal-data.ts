import type { PortalDataset, PortalId } from "./types";

export const portalDatasets: Record<PortalId, PortalDataset> = {
  underwriter: {
    metrics: [
      { label: "Open Submissions", value: "148", trend: "+12 today" },
      { label: "Referral SLA", value: "3.1 hrs", trend: "-18%" },
      { label: "Bound Premium", value: "$2.4M", trend: "+9.5%" },
    ],
    highlights: [
      "High priority manufacturing accounts require manual referral.",
      "Workers compensation scorecard model updated in region East.",
      "2 catastrophe-exposed accounts flagged for reinspection.",
    ],
    tasks: [
      {
        id: "UW-1024",
        item: "Review coastal property packet",
        owner: "Noah Williams",
        status: "In Review",
        updatedAt: "5m ago",
        priority: "High",
      },
      {
        id: "UW-1042",
        item: "Approve renewal endorsement",
        owner: "Priya Nair",
        status: "Ready",
        updatedAt: "21m ago",
        priority: "Medium",
      },
      {
        id: "UW-1047",
        item: "Escalate loss-run exception",
        owner: "Aria Patel",
        status: "Blocked",
        updatedAt: "42m ago",
        priority: "High",
      },
    ],
  },
  "product-config": {
    metrics: [
      { label: "Active Products", value: "32", trend: "+2 this quarter" },
      { label: "Rules Published", value: "419", trend: "+18" },
      { label: "Pending Change Sets", value: "7", trend: "stable" },
    ],
    highlights: [
      "Small business package v4 waiting for legal sign-off.",
      "Auto line deductible matrix synced with rating service.",
      "Endorsement library clean-up scheduled for Friday.",
    ],
    tasks: [
      {
        id: "PC-301",
        item: "Publish SME umbrella plan",
        owner: "Jade Ellis",
        status: "In Review",
        updatedAt: "9m ago",
        priority: "High",
      },
      {
        id: "PC-317",
        item: "Update wildfire surcharge bands",
        owner: "Aria Patel",
        status: "Queued",
        updatedAt: "37m ago",
        priority: "Medium",
      },
      {
        id: "PC-318",
        item: "Archive unused rider template",
        owner: "Noah Williams",
        status: "Ready",
        updatedAt: "1h ago",
        priority: "Low",
      },
    ],
  },
  "sales-portal": {
    metrics: [
      { label: "Qualified Leads", value: "264", trend: "+16%" },
      { label: "Quote to Bind", value: "41%", trend: "+4pts" },
      { label: "Pipeline Value", value: "$8.7M", trend: "+$0.6M" },
    ],
    highlights: [
      "Midwest agency segment outperforming target by 12%.",
      "Digital self-serve funnel needs faster quote turnaround.",
      "3 strategic accounts in final underwriting stage.",
    ],
    tasks: [
      {
        id: "SP-882",
        item: "Call back enterprise prospect",
        owner: "Sophia Chen",
        status: "In Review",
        updatedAt: "3m ago",
        priority: "High",
      },
      {
        id: "SP-893",
        item: "Refresh broker scorecard",
        owner: "Mason Rivera",
        status: "Queued",
        updatedAt: "18m ago",
        priority: "Medium",
      },
      {
        id: "SP-907",
        item: "Prepare Q2 win/loss deck",
        owner: "Diego Silva",
        status: "Ready",
        updatedAt: "46m ago",
        priority: "Low",
      },
    ],
  },
  "broker-portal": {
    metrics: [
      { label: "Live Broker Accounts", value: "118", trend: "+7" },
      { label: "Avg Submission TAT", value: "1.9 days", trend: "-0.3" },
      { label: "Commission Paid", value: "$1.3M", trend: "+11%" },
    ],
    highlights: [
      "Two broker statements delayed by external payment processor.",
      "Submission quality score improved after template rollout.",
      "Regional broker training webinar starts tomorrow at 10 AM.",
    ],
    tasks: [
      {
        id: "BP-120",
        item: "Resolve missing statement dispute",
        owner: "Mason Rivera",
        status: "Blocked",
        updatedAt: "12m ago",
        priority: "High",
      },
      {
        id: "BP-132",
        item: "Approve top-tier commission tier",
        owner: "Aria Patel",
        status: "In Review",
        updatedAt: "24m ago",
        priority: "Medium",
      },
      {
        id: "BP-144",
        item: "Publish monthly broker digest",
        owner: "Sophia Chen",
        status: "Ready",
        updatedAt: "51m ago",
        priority: "Low",
      },
    ],
  },
};

export function getPortalDataset(portalId: PortalId): PortalDataset {
  return portalDatasets[portalId];
}
