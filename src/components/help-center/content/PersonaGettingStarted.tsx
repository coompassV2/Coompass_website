
import React from "react";
import { PersonaType, personaLabels } from "@/utils/personaLabels";
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";

interface PersonaGettingStartedProps {
  persona: PersonaType;
}

export function PersonaGettingStarted({ persona }: PersonaGettingStartedProps) {
  // Default content in case of invalid persona
  if (!persona || !personaLabels[persona]) {
    console.error(`Invalid persona type: ${persona}`);
    return (
      <div className="p-4 border rounded-md bg-red-50 text-red-700">
        <p>Error: Invalid persona type provided.</p>
      </div>
    );
  }

  // Content specific to each persona
  const personaContent = {
    "company": {
      intro: "Welcome to Coompass for Companies! Our platform helps your business engage employees in meaningful volunteering and achieve your ESG goals.",
      steps: [
        {
          title: "Set up your company profile",
          description: "Add your company details, logo, and mission statement to establish your presence.",
        },
        {
          title: "Invite employees",
          description: "Grow your impact by inviting team members to join your company's volunteering initiatives.",
        },
        {
          title: "Track impact metrics",
          description: "Monitor your company's contribution and ESG performance through our analytics dashboard.",
        }
      ]
    },
    "organization": {
      intro: "Welcome to Coompass for Nonprofits! Our platform connects your organization with corporations and volunteers to amplify your impact.",
      steps: [
        {
          title: "Complete your organization profile",
          description: "Showcase your mission, impact areas, and needs to attract potential partners.",
        },
        {
          title: "Create volunteer opportunities",
          description: "Post missions and projects that corporate volunteers can participate in.",
        },
        {
          title: "Connect with companies",
          description: "Explore and establish partnerships with companies aligned with your mission.",
        },
        {
          title: "Track volunteer engagement",
          description: "Monitor volunteer hours, impact metrics, and generate reports for stakeholders.",
        }
      ]
    },
    "volunteer": {
      intro: "Welcome to Coompass for Volunteers! Discover meaningful ways to contribute your skills and time to causes you care about.",
      steps: [
        {
          title: "Discover missions",
          description: "Browse and filter through available volunteering opportunities that match your interests.",
        },
        {
          title: "Track your impact",
          description: "Monitor your volunteering hours, skills development, and overall contribution.",
        },
        {
          title: "Connect with organizations",
          description: "Follow nonprofits and build relationships for ongoing volunteering opportunities.",
        }
      ]
    }
  } as Record<PersonaType, {
    intro: string;
    steps: Array<{
      title: string;
      description: string;
    }>;
  }>;

  // Safely access content
  const content = personaContent[persona] || {
    intro: "Welcome to Coompass!",
    steps: []
  };

  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">Getting Started as a {personaLabels[persona]?.title || "User"}</h3>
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
        <h4 className="font-semibold mb-2">Need more help?</h4>
        <p className="text-sm text-gray-700">
          Need help with Coompass? Contact our team at{" "}
          <a href="mailto:hello@coompass.org" className="text-coompass-success hover:underline">
            hello@coompass.org
          </a>
          .
        </p>
      </div>
    </div>
  );
}
