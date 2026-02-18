import { Badge } from "../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";

export interface DashboardMetric {
  label: string;
  value: string;
  trend: string;
}

export interface DashboardTask {
  id: string;
  item: string;
  owner: string;
  status: "Queued" | "In Review" | "Blocked" | "Ready";
  priority: "High" | "Medium" | "Low";
  updatedAt: string;
}

interface PortalDashboardProps {
  metrics: DashboardMetric[];
  highlights: string[];
  tasks: DashboardTask[];
}

function statusVariant(status: DashboardTask["status"]):
  | "default"
  | "secondary"
  | "warning"
  | "danger" {
  if (status === "Blocked") {
    return "danger";
  }

  if (status === "Queued") {
    return "secondary";
  }

  if (status === "In Review") {
    return "warning";
  }

  return "default";
}

export function PortalDashboard({
  metrics,
  highlights,
  tasks,
}: PortalDashboardProps): React.JSX.Element {
  return (
    <>
      <section className="grid gap-4 md:grid-cols-3">
        {metrics.map((metric) => (
          <Card key={metric.label}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-[hsl(var(--muted-foreground))]">
                {metric.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold tracking-tight">{metric.value}</p>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">{metric.trend}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.05fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Work Queue</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Item</TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Updated</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tasks.map((task) => (
                  <TableRow key={task.id}>
                    <TableCell className="font-medium">{task.id}</TableCell>
                    <TableCell>{task.item}</TableCell>
                    <TableCell>{task.owner}</TableCell>
                    <TableCell>
                      <Badge variant={statusVariant(task.status)}>{task.status}</Badge>
                    </TableCell>
                    <TableCell>{task.priority}</TableCell>
                    <TableCell>{task.updatedAt}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Operational Highlights</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--muted)/0.35)] p-3 text-sm"
                >
                  {highlight}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>
    </>
  );
}
