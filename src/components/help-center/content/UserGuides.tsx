
import React from "react";
import { PersonaType } from "@/utils/personaLabels";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GuideCategory } from "./guides/GuideCategory";
import { EmptyGuides } from "./guides/EmptyGuides";
import { VideoTutorials } from "./guides/VideoTutorials";
import { guides } from "./guides/guidesData";
import { filterGuidesBySearchQuery } from "./guides/guideUtils";
import { UserGuidesProps } from "./guides/types";
import { getHelpCopy } from "@/content/helpCopy";
import { useLocale } from "@/hooks/useLocale";

const GUIDE_PT: Record<string, string> = {
  "Account & Setup": "Conta e configuração",
  "Partnerships & Missions": "Parcerias e missões",
  "Analytics & Reporting": "Análise e reporting",
  "Volunteer Management": "Gestão de voluntariado",
  "Partnerships & Resources": "Parcerias e recursos",
  "Account & Profile": "Conta e perfil",
  "Finding Opportunities": "Encontrar oportunidades",
  "Impact & Growth": "Impacto e crescimento",
  "Setting up your company profile": "Configurar o perfil da empresa",
  "Learn how to create and optimize your company profile to showcase your impact goals.": "Saiba como criar e otimizar o perfil da empresa para apresentar os objetivos de impacto.",
  "Employee onboarding": "Integração de colaboradores",
  "Step-by-step guide to invite and onboard employees to your Coompass account.": "Guia passo a passo para convidar e integrar colaboradores na conta Coompass.",
  "Dashboard customization": "Personalização do dashboard",
  "Personalize your company dashboard to focus on the metrics that matter most.": "Personalize o dashboard da empresa para se focar nas métricas mais relevantes.",
  "Finding and establishing partnerships": "Encontrar e estabelecer parcerias",
  "Discover how to find and connect with nonprofit partners aligned with your impact goals.": "Saiba como encontrar e ligar-se a organizações sociais alinhadas com os objetivos de impacto.",
  "Creating volunteer opportunities": "Criar oportunidades de voluntariado",
  "Learn how to create engaging volunteer missions for your employees.": "Saiba como criar missões de voluntariado envolventes para os colaboradores.",
  "Managing team volunteering": "Gerir voluntariado de equipa",
  "Strategies for organizing and managing team-based volunteering activities.": "Estratégias para organizar e gerir atividades de voluntariado em equipa.",
  "Understanding your impact metrics": "Compreender as métricas de impacto",
  "Guide to interpreting and utilizing the analytics in your company dashboard.": "Guia para interpretar e utilizar a análise no dashboard da empresa.",
  "Generating social impact reports": "Gerar relatórios de impacto social",
  "How to create structured social impact reports using your Coompass activity data.": "Como criar relatórios estruturados de impacto social com os dados de atividade da Coompass.",
  "Tracking employee engagement": "Acompanhar o envolvimento dos colaboradores",
  "Methods to monitor and improve employee participation in volunteering initiatives.": "Métodos para monitorizar e melhorar a participação dos colaboradores nas iniciativas de voluntariado.",
  "Setting up your nonprofit profile": "Configurar o perfil da organização social",
  "Create a compelling profile that attracts volunteers and corporate partners.": "Crie um perfil apelativo que atraia voluntários e parceiros empresariais.",
  "Verifying your organization": "Verificar a organização",
  "Steps to complete the verification process and build trust on the platform.": "Passos para concluir o processo de verificação e gerar confiança na plataforma.",
  "Team member management": "Gestão de membros da equipa",
  "How to add team members and manage their permissions in your account.": "Como adicionar membros da equipa e gerir as respetivas permissões.",
  "Design effective missions that attract the right volunteers for your needs.": "Desenhe missões eficazes que atraiam os voluntários certos para as suas necessidades.",
  "Volunteer screening and selection": "Seleção de voluntários",
  "Best practices for reviewing applications and selecting volunteers.": "Boas práticas para analisar candidaturas e selecionar voluntários.",
  "Tracking volunteer hours and impact": "Acompanhar horas e impacto de voluntariado",
  "Systems for monitoring volunteer contributions and measuring outcomes.": "Sistemas para monitorizar contributos de voluntários e medir resultados.",
  "Attracting corporate partners": "Atrair parceiros empresariais",
  "Strategies for connecting with companies that align with your mission.": "Estratégias para ligar-se a empresas alinhadas com a missão.",
  "Resource requests and management": "Pedidos e gestão de recursos",
  "How to effectively request and manage resources from partner companies.": "Como pedir e gerir recursos de empresas parceiras.",
  "Finding pro bono services": "Encontrar serviços pro bono",
  "Guide to connecting with external partners for specialized assistance.": "Guia para ligar-se a parceiros externos para apoio especializado.",
  "Setting your volunteering preferences": "Definir preferências de voluntariado",
  "How to set preferences that help you find the right opportunities.": "Como definir preferências que ajudam a encontrar as oportunidades certas.",
  "Building your skills inventory": "Construir o inventário de competências",
  "Guide to documenting and developing your volunteering skills.": "Guia para documentar e desenvolver competências de voluntariado.",
  "Searching for missions": "Pesquisar missões",
  "How to use filters and search tools to find the perfect volunteering opportunity.": "Como usar filtros e pesquisa para encontrar a oportunidade de voluntariado adequada.",
  "Applying for volunteering positions": "Candidatar-se a oportunidades de voluntariado",
  "Best practices for applying and increasing your chances of selection.": "Boas práticas para se candidatar e aumentar as hipóteses de seleção.",
  "Virtual volunteering options": "Opções de voluntariado virtual",
  "Guide to finding and participating in remote volunteering opportunities.": "Guia para encontrar e participar em oportunidades de voluntariado remoto.",
  "Tracking your volunteering impact": "Acompanhar o impacto do voluntariado",
  "How to monitor and showcase your contributions and achievements.": "Como monitorizar e apresentar contributos e conquistas.",
  "Getting certificates and recognition": "Obter certificados e reconhecimento",
  "Steps to request and share verification of your volunteering work.": "Passos para pedir e partilhar a verificação do trabalho de voluntariado.",
  "Building a volunteering portfolio": "Construir um portefólio de voluntariado",
  "Creating a compelling record of your volunteering journey and impact.": "Criar um registo apelativo do percurso e do impacto de voluntariado.",
};

function localizeGuides(
  personaGuides: Record<string, { title: string; description: string; path: string }[]>,
  copy: ReturnType<typeof getHelpCopy>,
) {
  if (copy.title !== "Centro de ajuda") return personaGuides;
  return Object.fromEntries(
    Object.entries(personaGuides).map(([category, items]) => [
      GUIDE_PT[category] ?? category,
      items.map((item) => ({
        ...item,
        title: GUIDE_PT[item.title] ?? item.title,
        description: GUIDE_PT[item.description] ?? item.description,
      })),
    ]),
  );
}

export function UserGuides({ persona, searchQuery }: UserGuidesProps) {
  const copy = getHelpCopy(useLocale());
  // Get guides for the current persona
  const personaGuides = localizeGuides(guides[persona] || {}, copy);
  
  // Filter guides if there's a search query
  const filteredGuides = filterGuidesBySearchQuery(personaGuides, searchQuery);

  // Check if we have any guides after filtering
  const hasGuides = Object.keys(filteredGuides).length > 0;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">{copy.userGuidesTitle}</h1>
      <p className="mb-6 text-sm text-gray-700">
        {copy.contactHelp}{" "}
        <a href="mailto:hello@coompass.org" className="text-coompass-success hover:underline">
          hello@coompass.org
        </a>
        .
      </p>
      
      <Tabs defaultValue="guides">
        <TabsList className="mb-4">
          <TabsTrigger value="guides">{copy.stepByStep}</TabsTrigger>
          <TabsTrigger value="videos">{copy.videoTutorials}</TabsTrigger>
        </TabsList>
        
        <TabsContent value="guides">
          {!hasGuides ? (
            <EmptyGuides />
          ) : (
            <div className="space-y-8">
              {Object.entries(filteredGuides).map(([category, categoryGuides]) => (
                <GuideCategory 
                  key={category}
                  category={category}
                  guides={categoryGuides}
                />
              ))}
            </div>
          )}
        </TabsContent>
        
        <TabsContent value="videos">
          <VideoTutorials />
        </TabsContent>
      </Tabs>
    </div>
  );
}
