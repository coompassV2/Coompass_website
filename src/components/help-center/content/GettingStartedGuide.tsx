import { Card, CardContent } from "@/components/ui/card";
import { PersonaGettingStarted } from "./PersonaGettingStarted";
import { PersonaType } from "@/utils/personaLabels";
import { GettingStartedGuideProps } from "./guides/types";
import { getHelpCopy } from "@/content/helpCopy";
import { useLocale } from "@/hooks/useLocale";

export function GettingStartedGuide({ persona }: GettingStartedGuideProps) {
  const copy = getHelpCopy(useLocale());
  if (!persona) {
    return (
      <div className="p-4 bg-amber-50 border border-amber-200 rounded-md">
        <p className="text-amber-700">{copy.selectPersona}</p>
      </div>
    );
  }
  
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">{copy.gettingStartedTitle}</h2>
      
      <Card className="mb-8">
        <CardContent className="p-6">
          <PersonaGettingStarted persona={persona as PersonaType} />
        </CardContent>
      </Card>
    </div>
  );
}
