import { ExternalLink, Lightbulb, MessageSquare } from 'lucide-react';

import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { env } from '@/config/env';

export function ChatPanel() {
  return (
    <div className="space-y-6">
      <Alert variant="warning">
        <Lightbulb className="h-4 w-4" />
        <AlertDescription>
          <strong>Tip:</strong> Ask questions about your uploaded documents and
          pipeline results. Try: &quot;What HVAC items are in the BOQ?&quot; or
          &quot;Show me discrepancies&quot;.
        </AlertDescription>
      </Alert>

      <Card>
        <CardContent className="flex flex-col items-center px-6 py-12 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
            <MessageSquare className="h-7 w-7" />
          </div>
          <h2 className="text-xl font-semibold text-primary">HAC BOQ Assistant</h2>
          <p className="mt-2 max-w-lg text-sm text-muted-foreground">
            Chat with AI about your tender documents, BOQ items, specifications,
            and discrepancies.
          </p>
          <Button asChild className="mt-6">
            <a href={env.qBusinessUrl} target="_blank" rel="noreferrer">
              Open Chat Assistant
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
          <p className="mt-4 text-xs text-muted-foreground">
            Opens in a new tab. Log in with your SSO credentials.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
