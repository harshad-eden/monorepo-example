import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";

interface AccessDeniedProps {
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
}

export function AccessDenied({
  title,
  description,
  actionLabel,
  actionHref,
}: AccessDeniedProps): React.JSX.Element {
  return (
    <div className="mx-auto flex min-h-screen max-w-xl items-center px-6">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <a href={actionHref}>
            <Button>{actionLabel}</Button>
          </a>
        </CardContent>
      </Card>
    </div>
  );
}
