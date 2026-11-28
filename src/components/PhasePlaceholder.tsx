import { ArrowLeft, Construction } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';

interface PhasePlaceholderProps {
  title: string;
  phase: string;
  description: string;
  plannedCapabilities: string[];
  backTo?: string;
  backLabel?: string;
}

export function PhasePlaceholder({
  title,
  phase,
  description,
  plannedCapabilities,
  backTo = '/home',
  backLabel = 'Back to Home',
}: PhasePlaceholderProps) {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Badge variant="brand" className="mb-2">
            {phase}
          </Badge>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            {title}
          </h1>
        </div>
        <Link to={backTo}>
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4" />
            {backLabel}
          </Button>
        </Link>
      </div>

      <Card>
        <CardContent className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
              <Construction className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Scheduled Module — Not Yet Active in Phase 1
              </h2>
              <p className="mt-1 text-sm text-slate-600">{description}</p>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Planned Capabilities
            </p>
            <ul className="mt-2.5 grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
              {plannedCapabilities.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
