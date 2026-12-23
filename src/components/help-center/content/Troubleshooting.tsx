import { PersonaType } from "@/utils/personaLabels";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { InfoIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getHelpCopy, helpPersonaKey } from "@/content/helpCopy";
import { useLocale } from "@/hooks/useLocale";

interface TroubleshootingProps {
  persona: PersonaType;
  searchQuery: string;
}

export function Troubleshooting({ persona, searchQuery }: TroubleshootingProps) {
  const copy = getHelpCopy(useLocale());
  const allIssues = [...copy.commonIssues, ...(copy.personaIssues[helpPersonaKey(persona)] ?? [])];
  const filteredIssues = searchQuery 
    ? allIssues.filter(issue => 
        issue.issue.toLowerCase().includes(searchQuery.toLowerCase()) || 
        issue.solution.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : allIssues;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">{copy.troubleshootingTitle}</h1>
      
      <Alert className="mb-6">
        <InfoIcon className="h-4 w-4" />
        <AlertTitle>{copy.immediateHelp}</AlertTitle>
        <AlertDescription>
          {copy.urgentHelp}{" "}
          <a href="https://tally.so/r/3xYk7o" target="_blank" rel="noopener noreferrer" className="text-coompass-success hover:underline">{copy.helpForm}</a>.
        </AlertDescription>
      </Alert>
      
      <div className="space-y-6">
        {filteredIssues.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500">{copy.noTroubleshooting}</p>
          </div>
        ) : (
          filteredIssues.map((item, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="text-lg">{item.issue}</CardTitle>
                <CardDescription>{item.solution}</CardDescription>
              </CardHeader>
              <CardContent>
                <h4 className="font-semibold mb-2">{copy.stepsToResolve}</h4>
                <ol className="list-decimal pl-5 space-y-1">
                  {item.steps.map((step, stepIndex) => (
                    <li key={stepIndex}>{step}</li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          ))
        )}
      </div>
      
      <div className="mt-8 text-center border-t pt-6">
        <h3 className="font-semibold mb-3">{copy.stillIssues}</h3>
        <p className="text-gray-600 mb-4">
          {copy.supportReady}
        </p>
        <Button asChild>
          <a 
            href="https://tally.so/r/3xYk7o" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            {copy.contactSupportButton}
          </a>
        </Button>
      </div>
    </div>
  );
}
