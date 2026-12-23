import { PersonaType } from "@/utils/personaLabels";
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import { getHelpCopy, helpPersonaKey } from "@/content/helpCopy";
import { useLocale } from "@/hooks/useLocale";

interface PersonaGettingStartedProps {
  persona: PersonaType;
}

export function PersonaGettingStarted({ persona }: PersonaGettingStartedProps) {
  const copy = getHelpCopy(useLocale());
  const personaKey = helpPersonaKey(persona);
  const content = copy.personaGettingStarted[personaKey];
  const personaLabel =
    personaKey === "organization" ? copy.nonprofit : personaKey === "volunteer" ? copy.volunteer : copy.company;

  if (!content) {
    return (
      <div className="p-4 border rounded-md bg-red-50 text-red-700">
        <p>{copy.invalidPersona}</p>
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">{copy.gettingStartedAs} {personaLabel}</h3>
      <p className="text-gray-700 mb-6">{content.intro}</p>
      
      <div className="space-y-6">
        {content.steps.map((step, index) => (
          <Card key={index}>
            <CardHeader>
              <h4 className="text-2xl font-semibold leading-none tracking-tight flex items-center">
                <span className="flex items-center justify-center bg-coompass-success text-white rounded-full w-6 h-6 text-sm mr-3">
                  {index + 1}
                </span>
                {step.title}
              </h4>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">{step.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="mt-8 p-4 bg-coompass-success/10 rounded-lg">
        <h4 className="font-semibold mb-2">{copy.needMoreHelp}</h4>
        <p className="text-sm text-gray-700">
          {copy.contactHelp}{" "}
          <a href="mailto:hello@coompass.org" className="text-coompass-success hover:underline">
            hello@coompass.org
          </a>
          .
        </p>
      </div>
    </div>
  );
}
