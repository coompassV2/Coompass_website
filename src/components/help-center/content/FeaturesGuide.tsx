import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PersonaType } from "@/utils/personaLabels";
import { FeaturesGuideProps } from "./guides/types";
import { getHelpCopy, helpPersonaKey } from "@/content/helpCopy";
import { useLocale } from "@/hooks/useLocale";

export function FeaturesGuide({ persona }: FeaturesGuideProps) {
  const copy = getHelpCopy(useLocale());
  const currentFeatures = copy.featuresByPersona[helpPersonaKey(persona as PersonaType)] ?? copy.featuresByPersona.company;
  
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">{copy.featuresTitle}</h1>
      
      <Tabs defaultValue={currentFeatures[0].id} className="space-y-4">
        <TabsList className="w-full md:w-auto flex flex-wrap">
          {currentFeatures.map((feature) => (
            <TabsTrigger key={feature.id} value={feature.id}>
              {feature.title}
            </TabsTrigger>
          ))}
        </TabsList>
        
        {currentFeatures.map((feature) => (
          <TabsContent key={feature.id} value={feature.id}>
            <Card>
              <CardHeader>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h3 className="font-medium">{copy.howToAccess}</h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.id === "dashboard" 
                      ? copy.accessDashboard
                      : copy.accessSection.replace("{title}", feature.title)}
                  </p>
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-medium">{copy.keyCapabilities}</h3>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    {copy.capabilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-medium">{copy.relatedFeatures}</h3>
                  <div className="flex flex-wrap gap-2">
                    {currentFeatures
                      .filter(relatedFeature => relatedFeature.id !== feature.id)
                      .map(relatedFeature => (
                        <span 
                          key={relatedFeature.id} 
                          className="inline-block bg-muted px-2 py-1 text-xs rounded-md"
                        >
                          {relatedFeature.title}
                        </span>
                      ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
