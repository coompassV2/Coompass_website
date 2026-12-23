import type { SolutionPageContent } from "@/content/solutionPages";

export const SOLUTION_PAGES_PT: SolutionPageContent[] = [
  {
    slug: "corporate-volunteering",
    path: "/pt/solucoes/voluntariado-empresarial",
    navLabel: "Voluntariado empresarial",
    seoTitle: "Software de voluntariado empresarial | Coompass",
    seoDescription:
      "Gira programas de voluntariado empresarial com missões, registos de participação e coordenação de parceiros. Marque uma demonstração Coompass.",
    eyebrow: "Voluntariado empresarial",
    h1: "Software de voluntariado empresarial para programas de colaboradores",
    definition:
      "A Coompass é um software de voluntariado empresarial para empresas que querem envolver os colaboradores em iniciativas sociais estruturadas, com missões, registos de participação e coordenação de parceiros no mesmo sítio.",
    audience:
      "Foi pensado para equipas de Responsabilidade Social, Sustentabilidade, ESG, Recursos Humanos, People & Culture e Impacto Social que precisam de gerir o voluntariado como um programa operacional, e não como uma sucessão de eventos isolados.",
    problemsTitle: "Problemas a que esta solução responde",
    problems: [
      {
        title: "Os programas vivem em folhas de cálculo e email",
        body: "As equipas têm dificuldade em ver que missões estão abertas, quem se inscreveu e o que foi realizado em vários escritórios ou empresas do grupo.",
      },
      {
        title: "Os colaboradores não encontram oportunidades relevantes",
        body: "Sem um catálogo partilhado de missões, a participação depende de convites informais e de coordenação de última hora.",
      },
      {
        title: "A execução com parceiros é difícil de acompanhar",
        body: "As equipas de responsabilidade social precisam de uma visão mais clara da colaboração com organizações sociais, das causas apoiadas e da atividade concluída.",
      },
      {
        title: "A liderança pede evidência, não apenas relatos",
        body: "Os responsáveis de pessoas e sustentabilidade precisam de participação, horas e atividade do programa que possam partilhar internamente.",
      },
    ],
    approachTitle: "Como a Coompass apoia o voluntariado empresarial",
    approach: [
      "As empresas podem criar missões de voluntariado, convidar colaboradores a participar e manter a participação num registo partilhado.",
      "As organizações sociais parceiras podem colaborar na execução, enquanto as equipas internas mantêm visibilidade da atividade em todo o programa.",
      "Os dashboards e os relatórios estruturados ajudam as equipas a rever participação, causas e parcerias sem reconstruir a história a partir de ficheiros dispersos.",
    ],
    capabilitiesTitle: "Capacidades verificadas",
    capabilities: [
      {
        title: "Missões de voluntariado de colaboradores",
        body: "Publique missões e dê aos colaboradores uma forma de descobrir oportunidades e registar a participação.",
      },
      {
        title: "Colaboração com organizações sociais parceiras",
        body: "Coordene atividades com as organizações sociais envolvidas na execução do programa.",
      },
      {
        title: "Programas internos de impacto",
        body: "Permita que as equipas internas criem e executem as suas próprias iniciativas de impacto na mesma estrutura operacional.",
      },
      {
        title: "Participação e reporting",
        body: "Acompanhe a atividade e consolide registos em relatórios de participação, causas e parcerias.",
      },
    ],
    useCasesTitle: "Casos de utilização práticos",
    useCases: [
      {
        title: "Voluntariado de colaboradores em todo o grupo",
        body: "Um grupo empresarial pode ligar colaboradores, organizações sociais parceiras e causas em várias empresas num único programa.",
      },
      {
        title: "Dias de voluntariado de equipas locais",
        body: "As equipas de Recursos Humanos e Responsabilidade Social podem abrir missões para locais específicos, acompanhar quem participou e guardar o registo do que foi realizado.",
      },
      {
        title: "Programas contínuos por causa",
        body: "As equipas podem executar iniciativas recorrentes com parceiros, em vez de tratar o voluntariado como um único evento anual.",
      },
    ],
    evidenceTitle: "Evidência de clientes",
    evidenceIntro:
      "O Grupo BRISA utiliza a Coompass como infraestrutura digital do Impact+, o seu programa de impacto social em todo o grupo.",
    evidence: [
      {
        storyPath: "/pt/casos-de-sucesso/brisa",
        storyLabel: "Grupo BRISA / Impact+",
        summary:
          "O Impact+ liga colaboradores, organizações sociais parceiras e as causas relevantes para as comunidades servidas pela Brisa. Os colaboradores aderem a missões de voluntariado, as organizações parceiras executam atividades e as equipas internas podem criar os seus próprios programas de impacto.",
        metrics: [
          {
            value: "4 837",
            label: "Beneficiários alcançados",
            note: "Reportados por organizações sociais através da plataforma. Acumulado desde o lançamento do projeto. Não é uma contagem de indivíduos deduplicados.",
          },
          {
            value: "50+",
            label: "Organizações sociais parceiras",
            note: "Organizações sociais parceiras ligadas ao Impact+. Acumulado desde o lançamento do projeto.",
          },
          {
            value: "17",
            label: "Causas sociais apoiadas",
            note: "Causas sociais apoiadas através da atividade do programa Impact+. Acumulado desde o lançamento do projeto.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "O que é um software de voluntariado empresarial?",
        answer:
          "É uma plataforma que ajuda uma empresa a publicar oportunidades de voluntariado, registar a participação dos colaboradores e manter os registos do programa com as organizações parceiras.",
      },
      {
        question: "Quem utiliza a Coompass para voluntariado empresarial?",
        answer:
          "Equipas de Responsabilidade Social, ESG, Sustentabilidade, Recursos Humanos, People & Culture e Impacto Social utilizam-na para gerir o voluntariado de colaboradores e manter registos estruturados de participação.",
      },
      {
        question: "A Coompass substitui as organizações sociais parceiras?",
        answer:
          "Não. As organizações parceiras continuam a executar as atividades. A Coompass ajuda a empresa a coordenar missões, participação e reporting em torno dessa colaboração.",
      },
      {
        question: "A informação pode apoiar o reporting de sustentabilidade ou ESG?",
        answer:
          "Sim, como utilização a jusante. A Coompass gera dados e evidência de impacto social, como participação e atividade do programa, que podem apoiar um reporting mais amplo de sustentabilidade e ESG. Não é software de conformidade ESG.",
      },
    ],
    relatedLinks: [
      { href: "/pt/para-empresas", label: "Gestão de impacto social para empresas" },
      { href: "/pt/solucoes/gestao-de-voluntariado", label: "Software de gestão de voluntariado" },
      { href: "/pt/solucoes/parcerias-sociais", label: "Software de parcerias sociais" },
      { href: "/pt/precos", label: "Planos e preços" },
      { href: "/pt/casos-de-sucesso/brisa", label: "Caso de sucesso Grupo BRISA / Impact+" },
    ],
    blogLinks: [
      { href: "/blog/the-rise-of-impactful-volunteering", label: "The Rise of Impactful Volunteering" },
      {
        href: "/blog/route-to-impact-a-successful-testbed-collaboration-with-grupo-brisa",
        label: "Route to Impact: collaboration with Grupo BRISA",
      },
    ],
  },
  {
    slug: "social-impact-management",
    path: "/pt/solucoes/gestao-de-impacto-social",
    navLabel: "Gestão de impacto social",
    seoTitle: "Software de gestão de impacto social | Coompass",
    seoDescription:
      "Gira iniciativas de impacto social, pessoas, parceiros e registos de programa numa plataforma operacional. Para empresas, organizações sociais e instituições.",
    eyebrow: "Gestão de impacto social",
    h1: "Software de gestão de impacto social para programas e parceiros",
    definition:
      "A Coompass é um software de gestão de impacto social que ajuda as organizações a planear iniciativas, envolver pessoas, coordenar parceiros e manter registos estruturados da atividade do programa.",
    audience:
      "Serve empresas, organizações sociais, universidades, municípios, fundações e outras organizações que gerem programas de impacto social entre equipas ou setores.",
    problemsTitle: "Problemas a que esta solução responde",
    problems: [
      {
        title: "As iniciativas estão dispersas pelas equipas",
        body: "O voluntariado, as parcerias e os programas internos vivem muitas vezes em ficheiros separados, sem uma visão partilhada do que está a decorrer.",
      },
      {
        title: "O trabalho intersetorial é difícil de coordenar",
        body: "Empresas, organizações sociais e instituições precisam de um sítio comum para acompanhar missões, participação e atividade dos parceiros.",
      },
      {
        title: "O acompanhamento operacional depende de insistência manual",
        body: "Sem fluxos estruturados, as equipas gastam tempo a reconstruir quem participou e o que foi realizado.",
      },
      {
        title: "Os stakeholders precisam de uma visão operacional mais clara",
        body: "A liderança pede visibilidade do programa, e não apenas uma narrativa de fim de ano.",
      },
    ],
    approachTitle: "Como a Coompass apoia a gestão de impacto social",
    approach: [
      "As organizações podem centralizar iniciativas, missões e colaboração com parceiros numa única plataforma.",
      "As pessoas podem descobrir oportunidades, candidatar-se ou inscrever-se e manter registos de participação.",
      "As equipas de programa podem acompanhar a atividade e produzir atualizações estruturadas para públicos internos e externos.",
    ],
    capabilitiesTitle: "Capacidades verificadas",
    capabilities: [
      {
        title: "Gestão de iniciativas e missões",
        body: "Crie e acompanhe programas, projetos e missões com registos operacionais mais claros.",
      },
      {
        title: "Envolvimento de pessoas",
        body: "Dê a colaboradores, voluntários ou participantes da comunidade uma forma de encontrar missões e registar a participação.",
      },
      {
        title: "Coordenação de parceiros",
        body: "Ligue empresas, organizações sociais e equipas institucionais em torno da atividade partilhada do programa.",
      },
      {
        title: "Dashboards e reporting estruturado",
        body: "Reveja utilizadores, missões, projetos e resultados através de dashboards e relatórios estruturados.",
      },
    ],
    useCasesTitle: "Casos de utilização práticos",
    useCases: [
      {
        title: "Operações empresariais de impacto social",
        body: "Uma empresa ou grupo pode gerir voluntariado, trabalho com parceiros e programas internos a partir de uma visão operacional única.",
      },
      {
        title: "Programas institucionais",
        body: "Universidades, municípios e fundações podem coordenar iniciativas, parceiros e registos de participação.",
      },
      {
        title: "Programas entre organizações",
        body: "Um programa que envolve uma organização social e um parceiro empresarial pode manter missões, voluntários e resultados no mesmo processo.",
      },
    ],
    evidenceTitle: "Evidência de clientes",
    evidenceIntro:
      "Os casos aprovados mostram a Coompass como infraestrutura operacional de programas empresariais, sociais e institucionais.",
    evidence: [
      {
        storyPath: "/pt/casos-de-sucesso/brisa",
        storyLabel: "Grupo BRISA / Impact+",
        summary:
          "O Impact+ é a infraestrutura digital do Grupo Brisa para o impacto social, ligando colaboradores, organizações sociais parceiras e causas em todo o grupo.",
        metrics: [
          {
            value: "4 837",
            label: "Beneficiários alcançados",
            note: "Reportados por organizações sociais através da plataforma. Acumulado desde o lançamento do projeto. Não é uma contagem de indivíduos deduplicados.",
          },
          {
            value: "50+",
            label: "Organizações sociais parceiras",
            note: "Organizações sociais parceiras ligadas ao Impact+. Acumulado desde o lançamento do projeto.",
          },
        ],
      },
      {
        storyPath: "/pt/casos-de-sucesso/cruz-vermelha-sonae-sierra",
        storyLabel: "Cruz Vermelha Portuguesa / Sonae Sierra - Geração Futuro",
        summary:
          "A plataforma digital apoia a operação do programa: os voluntários encontram missões, candidatam-se, acompanham a participação e registam horas. As delegações gerem voluntários e missões. Os administradores acompanham utilizadores, missões, projetos e resultados.",
        metrics: [
          {
            value: "1 000+",
            label: "Crianças alcançadas",
            note: "Reportadas por organizações sociais através da plataforma. Acumulado desde o lançamento do projeto. Não é uma contagem de indivíduos deduplicados.",
          },
          {
            value: "80+",
            label: "Laboratórios realizados",
            note: "Laboratórios realizados através do programa. Acumulado desde o lançamento do projeto.",
          },
        ],
      },
      {
        storyPath: "/pt/casos-de-sucesso/grace",
        storyLabel: "GRACE / Plataforma +Impacto",
        summary:
          "A Plataforma +Impacto é a porta digital da GRACE entre empresas e organizações da sociedade civil. As empresas membro exploram um catálogo curado, submetem pedidos de colaboração e recebem propostas.",
        metrics: [
          {
            value: "379",
            label: "Empresas membro com acesso à plataforma",
            note: "Empresas membro da GRACE com acesso através do hub GRACE. Não é apresentado como utilizadores ativos, clientes pagantes ou utilizadores registados da plataforma.",
          },
          {
            value: "202",
            label: "Organizações sociais parceiras",
            note: "Parceiros sociais da GRACE disponíveis para potencial colaboração. Trata-se da dimensão da rede, não de uma contagem de parcerias concluídas.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "O que é um software de gestão de impacto social?",
        answer:
          "É um software que ajuda uma organização a executar iniciativas sociais, coordenar as pessoas e os parceiros envolvidos e manter registos estruturados da atividade do programa.",
      },
      {
        question: "A Coompass destina-se apenas a empresas?",
        answer:
          "Não. As empresas são um público comercial central. Organizações sociais, universidades, municípios e fundações também podem usar a Coompass para coordenar programas, parceiros e reporting.",
      },
      {
        question: "Em que é que isto difere da página para empresas?",
        answer:
          "A página para empresas descreve a Coompass para equipas empresariais. Esta página explica o caso de utilização de gestão de impacto social em organizações que precisam de operar programas, pessoas e parceiros em conjunto.",
      },
      {
        question: "A Coompass disponibiliza software de conformidade ESG?",
        answer:
          "Não. A Coompass disponibiliza tecnologia operacional para programas de impacto social. Os dados e a evidência resultantes podem apoiar um reporting mais amplo de sustentabilidade e ESG, em particular na dimensão social.",
      },
    ],
    relatedLinks: [
      { href: "/pt/servicos", label: "Visão geral dos serviços da plataforma" },
      { href: "/pt/para-empresas", label: "Soluções para empresas" },
      { href: "/pt/para-organizacoes-sociais", label: "Soluções para organizações sociais" },
      { href: "/pt/para-municipios", label: "Soluções para municípios" },
      { href: "/pt/precos", label: "Planos e preços" },
      { href: "/pt/casos-de-sucesso", label: "Casos de sucesso" },
    ],
    blogLinks: [
      {
        href: "/blog/empowering-an-entire-ecosystem-onboarding-ngos-companies-and-their-workforce",
        label: "Empowering an entire ecosystem",
      },
      { href: "/blog/the-challenge-the-problem-the-solution", label: "The Challenge, The Problem, The Solution" },
    ],
  },
  {
    slug: "social-impact-reporting",
    path: "/pt/solucoes/medicao-e-reporting-de-impacto-social",
    navLabel: "Medição e reporting de impacto social",
    seoTitle: "Medição e reporting de impacto social | Coompass",
    seoDescription:
      "Meça horas de voluntariado, participação, beneficiários, causas e parcerias, e produza relatórios estruturados de impacto social. Não é software de conformidade ESG.",
    eyebrow: "Medição e reporting de impacto social",
    h1: "Medição e reporting de impacto social",
    definition:
      "A Coompass ajuda as organizações a medir a atividade de impacto social e a produzir relatórios estruturados a partir dos registos do programa, incluindo participação, horas de voluntariado, beneficiários, causas e parcerias.",
    audience:
      "Destina-se a equipas de Responsabilidade Social, Sustentabilidade, Impacto Social e de programa que precisam de dados sociais fiáveis para revisões internas e comunicação externa. A Coompass ajuda as organizações a gerar os dados e a evidência de impacto social que podem apoiar esforços mais amplos de reporting de sustentabilidade e ESG.",
    problemsTitle: "Problemas a que esta solução responde",
    problems: [
      {
        title: "Os números de impacto são reconstruídos à última hora",
        body: "As equipas recolhem horas, presenças e atualizações de parceiros em fontes diferentes quando o relatório está para sair.",
      },
      {
        title: "Os indicadores misturam-se sem definições",
        body: "Beneficiários, números de acesso e objetivos futuros confundem-se facilmente se cada métrica não mantiver o seu significado.",
      },
      {
        title: "A atividade do programa é difícil de evidenciar",
        body: "Os stakeholders perguntam o que foi realizado, quem participou e que causas ou parceiros estiveram envolvidos.",
      },
      {
        title: "O reporting é tratado como um produto de conformidade",
        body: "Muitas ferramentas prometem cobertura regulamentar. Os compradores continuam a precisar primeiro de registos operacionais dos programas sociais.",
      },
    ],
    approachTitle: "Como a Coompass apoia a medição e o reporting",
    approach: [
      "A atividade registada em missões, participação e colaboração com parceiros torna-se a fonte dos dashboards e dos relatórios estruturados.",
      "As equipas podem rever horas de voluntariado, participação, resultados do programa e atividade de parceria sem montar o registo à mão.",
      "A informação resultante pode apoiar o reporting interno e processos mais amplos de sustentabilidade ou ESG. A Coompass não certifica, não garante nem automatiza conformidade regulamentar.",
    ],
    capabilitiesTitle: "Capacidades verificadas",
    capabilities: [
      {
        title: "Indicadores de impacto social",
        body: "Acompanhe indicadores de programa como participação, causas apoiadas e beneficiários reportados.",
      },
      {
        title: "Horas de voluntariado e participação",
        body: "Mantenha registos de quem participou e das horas de voluntariado registadas nas missões.",
      },
      {
        title: "Beneficiários alcançados reportados",
        body: "Recolha números de beneficiários reportados por organizações sociais através da plataforma, com a definição publicada de cada métrica.",
      },
      {
        title: "Causas, parcerias e resultados do programa",
        body: "Reporte causas sociais apoiadas, parcerias com organizações sociais e atividade do programa para públicos internos e externos.",
      },
    ],
    useCasesTitle: "Casos de utilização práticos",
    useCases: [
      {
        title: "Revisões internas de programa",
        body: "As equipas de Responsabilidade Social e Impacto Social podem partilhar participação, horas e atividade de parceria com a liderança.",
      },
      {
        title: "Atualizações para parceiros e financiadores",
        body: "Os administradores de programa podem usar dashboards e relatórios estruturados para explicar o que foi realizado.",
      },
      {
        title: "Apoio a um reporting de sustentabilidade mais amplo",
        body: "Os dados sociais gerados na Coompass podem informar a dimensão social de um reporting de sustentabilidade e ESG preparado noutro sítio.",
      },
    ],
    evidenceTitle: "Evidência de clientes",
    evidenceIntro:
      "As métricas publicadas mantêm o significado original. Beneficiários reportados, números de acesso à rede e objetivos futuros não são intercambiáveis.",
    evidence: [
      {
        storyPath: "/pt/casos-de-sucesso/brisa",
        storyLabel: "Grupo BRISA / Impact+",
        summary:
          "A atividade é acompanhada e consolidada em relatórios automatizados, com visibilidade sobre beneficiários, causas, participação e parcerias.",
        metrics: [
          {
            value: "4 837",
            label: "Beneficiários alcançados",
            note: "Reportados por organizações sociais através da plataforma. Acumulado desde o lançamento do projeto. Não é uma contagem de indivíduos deduplicados, nem um resultado entregue apenas pela Coompass.",
          },
          {
            value: "17",
            label: "Causas sociais apoiadas",
            note: "Causas sociais apoiadas através da atividade do programa Impact+. Acumulado desde o lançamento do projeto.",
          },
        ],
      },
      {
        storyPath: "/pt/casos-de-sucesso/cruz-vermelha-sonae-sierra",
        storyLabel: "Cruz Vermelha Portuguesa / Sonae Sierra - Geração Futuro",
        summary:
          "Os administradores do programa acompanham utilizadores, missões, projetos e resultados através de dashboards e reporting estruturado.",
        metrics: [
          {
            value: "1 000+",
            label: "Crianças alcançadas",
            note: "Reportadas por organizações sociais através da plataforma. Acumulado desde o lançamento do projeto. Não é uma contagem de indivíduos deduplicados.",
          },
          {
            value: "6 900",
            label: "Crianças-alvo ao longo de dois anos",
            note: "Objetivo futuro do programa. Trata-se de uma meta, não de um resultado alcançado.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "O que cobre a medição e o reporting de impacto social na Coompass?",
        answer:
          "Cobre registos estruturados da atividade do programa, incluindo horas de voluntariado, participação, beneficiários reportados, causas sociais, parcerias com organizações sociais e resultados que as equipas podem usar em reporting interno e externo.",
      },
      {
        question: "A Coompass é uma plataforma de conformidade ESG ou CSRD?",
        answer:
          "Não. A Coompass não é uma plataforma de conformidade ESG, uma solução de reporting regulamentar, uma ferramenta de conformidade CSRD nem um prestador de certificação ESG. Disponibiliza tecnologia operacional para programas de impacto social.",
      },
      {
        question: "Os dados da Coompass podem apoiar o reporting de sustentabilidade?",
        answer:
          "Sim. A Coompass ajuda as organizações a gerar os dados e a evidência de impacto social que podem apoiar esforços mais amplos de reporting de sustentabilidade e ESG, em particular na dimensão social. Essa é uma utilização a jusante da informação, não um produto de conformidade.",
      },
      {
        question: "Como devem ser lidos os números de beneficiários?",
        answer:
          "As contagens publicadas de beneficiários são reportadas por organizações sociais através da plataforma, de forma acumulada desde o lançamento do projeto. Não são apresentadas como indivíduos deduplicados nem como resultados entregues apenas pela Coompass.",
      },
    ],
    relatedLinks: [
      { href: "/pt/solucoes/gestao-de-impacto-social", label: "Software de gestão de impacto social" },
      { href: "/pt/para-investidores-e-parceiros", label: "Informação para investidores e parceiros" },
      { href: "/pt/precos", label: "Planos e preços" },
      { href: "/pt/casos-de-sucesso", label: "Casos de sucesso" },
      { href: "/pt/casos-de-sucesso/brisa", label: "Exemplo de reporting Grupo BRISA / Impact+" },
    ],
    blogLinks: [
      { href: "/blog/the-esg-reporting-countdown-a-detailed-overview", label: "The ESG Reporting Countdown" },
      { href: "/blog/why-esg-adoption-is-here", label: "Why ESG Adoption Is Here" },
    ],
  },
  {
    slug: "nonprofit-partnerships",
    path: "/pt/solucoes/parcerias-sociais",
    navLabel: "Parcerias sociais",
    seoTitle: "Software de parcerias sociais | Coompass",
    seoDescription:
      "Ajude empresas e instituições a encontrar, pedir e coordenar colaboração com organizações sociais. Veja como a GRACE utiliza a Plataforma +Impacto.",
    eyebrow: "Parcerias sociais",
    h1: "Software de parcerias sociais para empresas e programas sociais",
    definition:
      "A Coompass apoia o trabalho de parcerias sociais ao ajudar as organizações a explorar oportunidades de colaboração, submeter pedidos e manter a atividade de parceria num processo estruturado.",
    audience:
      "Destina-se a equipas de Responsabilidade Social, Impacto Social e parcerias em empresas, e a redes ou instituições que ligam organizações membro a parceiros sociais.",
    problemsTitle: "Problemas a que esta solução responde",
    problems: [
      {
        title: "A procura de parceiros é informal",
        body: "As empresas recorrem muitas vezes a redes pessoais para encontrar organizações sociais alinhadas com geografia, causa ou tipo de ação.",
      },
      {
        title: "Os pedidos e o seguimento estão fragmentados",
        body: "Ideias de colaboração, apresentações e parcerias confirmadas podem ficar em caixas de correio separadas.",
      },
      {
        title: "As redes precisam de um catálogo partilhado",
        body: "As organizações associativas precisam de uma forma estruturada para as empresas explorarem parceiros, sem tratar o acesso como colaboração concluída.",
      },
      {
        title: "A execução continua a precisar de acompanhamento operacional",
        body: "Depois de uma parceria começar, as equipas precisam de visibilidade sobre missões, participação e atividade do programa.",
      },
    ],
    approachTitle: "Como a Coompass apoia as parcerias sociais",
    approach: [
      "As organizações podem manter a colaboração com parceiros na mesma plataforma usada para missões e registos de programa.",
      "Quando um catálogo curado faz parte do programa, as empresas podem explorar parceiros, submeter pedidos de colaboração e receber propostas.",
      "O trabalho confirmado pode depois continuar através de missões de voluntariado, registos de participação e reporting.",
    ],
    capabilitiesTitle: "Capacidades verificadas",
    capabilities: [
      {
        title: "Colaboração com parceiros",
        body: "Coordene iniciativas com organizações sociais parceiras envolvidas na execução do programa.",
      },
      {
        title: "Catálogo curado de parceiros",
        body: "Na Plataforma +Impacto, as empresas membro exploram um catálogo de parceiros alinhados com objetivos de impacto social.",
      },
      {
        title: "Pedidos de colaboração e propostas",
        body: "As empresas podem submeter pedidos e receber propostas com organizações selecionadas, contactos e oportunidades de colaboração.",
      },
      {
        title: "Acompanhamento de parcerias",
        body: "Pedidos, matching, propostas e parcerias resultantes podem ser acompanhados num processo estruturado.",
      },
    ],
    useCasesTitle: "Casos de utilização práticos",
    useCases: [
      {
        title: "Descoberta de parceiros pela empresa",
        body: "Uma equipa de Responsabilidade Social pode procurar organizações sociais alinhadas com a causa, a geografia e o tipo de ação que pretende apoiar.",
      },
      {
        title: "Colaboração em redes associativas",
        body: "Uma rede institucional pode dar às empresas membro acesso a parceiros sociais e a um processo estruturado de pedidos.",
      },
      {
        title: "Da parceria à execução do programa",
        body: "Depois de identificado um parceiro, as equipas podem executar missões e manter registos de participação com essa organização.",
      },
    ],
    evidenceTitle: "Evidência de clientes",
    evidenceIntro:
      "GRACE / Plataforma +Impacto é o caso de parceria aprovado. Os números de acesso e de rede não são contagens de utilizadores ativos.",
    evidence: [
      {
        storyPath: "/pt/casos-de-sucesso/grace",
        storyLabel: "GRACE / Plataforma +Impacto",
        summary:
          "A Plataforma +Impacto é a porta digital da GRACE entre empresas e organizações da sociedade civil. As empresas membro exploram um catálogo curado, submetem pedidos de colaboração e recebem propostas. A equipa GRACE avalia correspondências por geografia, causa social e tipo de ação, combinando matching estruturado com revisão humana.",
        metrics: [
          {
            value: "379",
            label: "Empresas membro com acesso à plataforma",
            note: "Empresas membro da GRACE com acesso através do hub GRACE. Não é apresentado como utilizadores ativos, clientes pagantes ou utilizadores registados da plataforma.",
          },
          {
            value: "202",
            label: "Organizações sociais parceiras",
            note: "Parceiros sociais da GRACE disponíveis para potencial colaboração. Trata-se da dimensão da rede, não de uma contagem de parcerias concluídas.",
          },
        ],
      },
      {
        storyPath: "/pt/casos-de-sucesso/brisa",
        storyLabel: "Grupo BRISA / Impact+",
        summary:
          "O Impact+ liga colaboradores a organizações sociais parceiras que executam atividades no terreno.",
        metrics: [
          {
            value: "50+",
            label: "Organizações sociais parceiras",
            note: "Organizações sociais parceiras ligadas ao Impact+. Acumulado desde o lançamento do projeto.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "O que é um software de parcerias sociais?",
        answer:
          "Ajuda as organizações a encontrar ou coordenar parceiros sociais, gerir pedidos de colaboração e manter a atividade de parceria ligada à execução do programa.",
      },
      {
        question: "Esta página destina-se a organizações sociais que procuram uma ferramenta de gestão?",
        answer:
          "As organizações sociais podem usar a Coompass para coordenar programas e voluntários. Esta página destina-se a empresas, redes e instituições que precisam de estruturar a colaboração com organizações sociais parceiras.",
      },
      {
        question: "As 379 empresas membro da GRACE significam 379 utilizadores ativos?",
        answer:
          "Não. O número publicado corresponde a empresas membro com acesso à plataforma através do hub GRACE. Não é apresentado como utilizadores ativos, clientes pagantes ou utilizadores registados da plataforma.",
      },
      {
        question: "A Coompass garante uma parceria concluída?",
        answer:
          "Não. A plataforma apoia descoberta, pedidos, propostas e acompanhamento. O matching na Plataforma +Impacto inclui também revisão humana pela equipa GRACE.",
      },
    ],
    relatedLinks: [
      { href: "/pt/para-organizacoes-sociais", label: "Coompass para organizações sociais" },
      { href: "/pt/para-empresas", label: "Coompass para empresas" },
      { href: "/pt/solucoes/voluntariado-empresarial", label: "Software de voluntariado empresarial" },
      { href: "/pt/precos", label: "Planos e preços" },
      { href: "/pt/casos-de-sucesso/grace", label: "Caso de sucesso GRACE / Plataforma +Impacto" },
    ],
    blogLinks: [
      { href: "/blog/coompass-joins-grace-empresas-responsaveis", label: "Coompass Joins GRACE" },
      {
        href: "/blog/spotlight-on-impact-meet-inspiring-social-organizations-lisbon-project",
        label: "Spotlight On Impact: Lisbon Project",
      },
    ],
  },
  {
    slug: "volunteer-management",
    path: "/pt/solucoes/gestao-de-voluntariado",
    navLabel: "Gestão de voluntariado",
    seoTitle: "Software de gestão de voluntariado | Coompass",
    seoDescription:
      "Coordene missões, candidaturas, participação e horas de voluntariado para organizações sociais, instituições e equipas de programa. Marque uma demonstração Coompass.",
    eyebrow: "Gestão de voluntariado",
    h1: "Software de gestão de voluntariado para missões, participação e horas",
    definition:
      "A Coompass é um software de gestão de voluntariado que ajuda as equipas de programa a publicar missões, receber candidaturas, acompanhar a participação e registar horas de voluntariado.",
    audience:
      "Destina-se a equipas de organizações sociais, instituições e programas que coordenam voluntários, incluindo programas entre organizações. O voluntariado empresarial centra-se em programas de colaboradores; esta página centra-se nas operações de voluntariado.",
    problemsTitle: "Problemas a que esta solução responde",
    problems: [
      {
        title: "A coordenação de voluntários é manual",
        body: "As equipas gerem candidaturas, presenças e horas em listas separadas, o que torna o acompanhamento lento.",
      },
      {
        title: "Os voluntários não veem com clareza as missões abertas",
        body: "Sem uma lista partilhada de missões, as pessoas perdem oportunidades ou candidatam-se por canais informais.",
      },
      {
        title: "As equipas locais e os administradores centrais precisam de visões diferentes",
        body: "As delegações gerem o dia a dia de voluntários e missões, enquanto os administradores precisam de utilizadores, projetos e resultados.",
      },
      {
        title: "As horas e a participação são difíceis de evidenciar mais tarde",
        body: "Os responsáveis de programa precisam de registos úteis para operações e reporting, e não apenas de uma contagem final.",
      },
    ],
    approachTitle: "Como a Coompass apoia a gestão de voluntariado",
    approach: [
      "Os voluntários podem encontrar missões, candidatar-se, acompanhar a participação e registar horas.",
      "As equipas locais podem gerir voluntários, publicar missões e acompanhar atividades.",
      "Os administradores de programa podem supervisionar utilizadores, missões, projetos e resultados através de dashboards e reporting estruturado.",
    ],
    capabilitiesTitle: "Capacidades verificadas",
    capabilities: [
      {
        title: "Descoberta de missões e candidaturas",
        body: "Publique missões para que os voluntários encontrem oportunidades e se candidatem.",
      },
      {
        title: "Registos de participação e horas",
        body: "Mantenha um registo da participação e das horas de voluntariado associadas à atividade do programa.",
      },
      {
        title: "Gestão local de missões",
        body: "Permita que delegações ou equipas locais gerem voluntários, publiquem missões e acompanhem atividades.",
      },
      {
        title: "Dashboards de programa",
        body: "Dê aos administradores visibilidade sobre utilizadores, missões, projetos e resultados.",
      },
    ],
    useCasesTitle: "Casos de utilização práticos",
    useCases: [
      {
        title: "Operações de voluntariado em organizações sociais",
        body: "Uma organização social pode publicar missões, acompanhar candidaturas e manter registos de horas dos seus programas.",
      },
      {
        title: "Programas de voluntariado jovem",
        body: "Um programa como o Geração Futuro pode coordenar voluntários formados em centros comerciais, escolas e comunidades.",
      },
      {
        title: "Voluntariado institucional",
        body: "Universidades ou fundações podem manter a participação e as horas de estudantes ou da comunidade num único registo operacional.",
      },
    ],
    evidenceTitle: "Evidência de clientes",
    evidenceIntro:
      "O Geração Futuro é o caso aprovado de operações de voluntariado. O número 6 900 é uma meta futura, não um resultado alcançado.",
    evidence: [
      {
        storyPath: "/pt/casos-de-sucesso/cruz-vermelha-sonae-sierra",
        storyLabel: "Cruz Vermelha Portuguesa / Sonae Sierra - Geração Futuro",
        summary:
          "O Geração Futuro apoia crianças dos 5 aos 12 anos em situação de vulnerabilidade. Jovens voluntários são formados e coordenados pela Juventude da Cruz Vermelha Portuguesa. Os voluntários encontram missões, candidatam-se, acompanham a participação e registam horas. As delegações gerem voluntários e missões.",
        metrics: [
          {
            value: "1 000+",
            label: "Crianças alcançadas",
            note: "Reportadas por organizações sociais através da plataforma. Acumulado desde o lançamento do projeto. Não é uma contagem de indivíduos deduplicados.",
          },
          {
            value: "13",
            label: "Centros comerciais",
            note: "Centros comerciais geridos pela Sonae Sierra onde decorre a atividade do programa. Acumulado desde o lançamento do projeto.",
          },
          {
            value: "80+",
            label: "Laboratórios realizados",
            note: "Laboratórios realizados através do programa. Acumulado desde o lançamento do projeto.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "O que é um software de gestão de voluntariado?",
        answer:
          "Ajuda uma equipa de programa a publicar missões, gerir candidaturas, acompanhar a participação e registar horas de voluntariado.",
      },
      {
        question: "Em que é que isto difere do voluntariado empresarial?",
        answer:
          "O voluntariado empresarial centra-se em programas de colaboradores dentro de uma empresa. A gestão de voluntariado centra-se na coordenação de voluntários, missões e horas para organizações sociais, instituições e operadores de programa.",
      },
      {
        question: "Os voluntários podem registar as próprias horas?",
        answer:
          "Sim. No programa Geração Futuro, os voluntários podem encontrar missões, candidatar-se, acompanhar a participação e registar as suas horas de voluntariado.",
      },
      {
        question: "O número de 6 900 crianças é um resultado alcançado?",
        answer:
          "Não. 6 900 crianças-alvo ao longo de dois anos é um objetivo futuro do programa. O número alcançado publicado no caso é de 1 000+ crianças alcançadas, conforme reportado por organizações sociais através da plataforma.",
      },
    ],
    relatedLinks: [
      { href: "/pt/para-organizacoes-sociais", label: "Coompass para organizações sociais" },
      { href: "/pt/informacao-voluntariado", label: "Informação de voluntariado para particulares" },
      { href: "/pt/solucoes/voluntariado-empresarial", label: "Software de voluntariado empresarial" },
      { href: "/pt/precos", label: "Planos e preços" },
      {
        href: "/pt/casos-de-sucesso/cruz-vermelha-sonae-sierra",
        label: "Caso de sucesso Geração Futuro",
      },
    ],
    blogLinks: [
      { href: "/blog/the-rise-of-impactful-volunteering", label: "The Rise of Impactful Volunteering" },
      {
        href: "/blog/spotlight-on-impact-meet-inspiring-social-organizations-pedalar-sem-idade",
        label: "Spotlight On Impact: Pedalar Sem Idade",
      },
    ],
  },
];
