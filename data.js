/**
 * DADOS CENTRALIZADOS DO PORTFÓLIO
 * Edite apenas este arquivo para atualizar informações pessoais,
 * adicionar novos projetos, ajustar sua stack ou cadastrar certificados.
 */

const PORTFOLIO_DATA = {
  profile: {
    name: "Vitor Lage",
    fullName: "Vitor Hugo de Oliveira Lage",
    badge: "Engenharia de IA • Automação • Infraestrutura",
    headline: "Infraestrutura de TI & Engenharia de Sistemas | Focado em Engenharia de IA e Automação.",
    email: "vitor.lage@email.com", // <-- Substitua pelo seu e-mail real
    github: "https://github.com/vitorlage",
    linkedin: "https://www.linkedin.com/in/vitor-oliveira-0a419a2b1",
    aboutParagraphs: [
      "Sou estudante de <strong>Engenharia de Sistemas na UFMG</strong>, técnico em <strong>Redes de Computadores pelo CEFET-MG</strong> e atualmente atuo como <strong>Analista de Infraestrutura II</strong> (Field Services).",
      "Minha base prática em ambientes corporativos — lidando com gestão de endpoints, redes, sistemas operacionais e operação de Service Desk — me deu clareza sobre onde existem gargalos reais em TI.",
      "Hoje meu foco é construir soluções práticas que unem <strong>engenharia de software, sistemas distribuídos, agentes de IA, RAG e automação</strong> para transformar operações de infraestrutura em processos mais inteligentes e escaláveis."
    ]
  },

  stack: [
    {
      category: "IA & Dados",
      icon: "cpu",
      items: ["Agentes de IA", "LLMs & Prompt Engineering", "RAG", "Orquestração Multiagente", "Python para Dados"]
    },
    {
      category: "Infraestrutura & Cloud",
      icon: "server",
      items: ["Microsoft Intune", "Endpoint Analytics", "Jamf Pro", "Windows Server", "Linux", "ServiceNow"]
    },
    {
      category: "Linguagens & Ferramentas",
      icon: "terminal",
      items: ["Python", "C", "Docker", "Git & GitHub", "PowerShell / Bash", "APIs REST"]
    },
    {
      category: "Redes & Sistemas",
      icon: "network",
      items: ["TCP/IP & Roteamento", "Active Directory", "Automação ITSM", "Diagnóstico de Hardware"]
    }
  ],

  projectCategories: ["Todos", "IA & Agentes", "Infra & Automação"],

  projects: [
    {
      id: "diagnostico-notebooks",
      title: "Diagnóstico Automatizado de Notebooks Corporativos",
      category: "Infra & Automação",
      categories: ["IA & Agentes", "Infra & Automação"],
      status: "Em desenvolvimento",
      summary: "Agente de IA para geração de laudos técnicos de substituição baseado em métricas do Microsoft Intune e Endpoint Analytics.",
      problem: "A avaliação manual de chamados de troca de notebooks consome tempo de Field Services e gera critérios inconsistentes. Este projeto automatiza a leitura de telemetria de saúde do dispositivo para embasar decisões técnicas.",
      architecture: [
        "Coleta e normalização de métricas de saúde (bateria, tempo de boot, falhas de disco e pontuação do Endpoint Analytics via Intune).",
        "Camada de análise com regras determinísticas combinadas a um Agente de IA para interpretação contextual do histórico do equipamento.",
        "Geração estruturada de laudo técnico padronizado recomendando manutenção corretiva, upgrade ou substituição do ativo."
      ],
      tags: ["Python", "Agentes de IA", "Microsoft Intune", "Endpoint Analytics", "Automação"],
      githubUrl: "https://github.com/vitorlage/projetos-portifolio-e-aprendizagem"
    },
    {
      id: "service-desk-n1-multiagente",
      title: "Service Desk N1 Multiagente",
      category: "IA & Agentes",
      categories: ["IA & Agentes", "Infra & Automação"],
      status: "Em desenvolvimento",
      summary: "Sistema multiagente voltado para triagem, pesquisa de soluções e resolução de incidentes de nível 1 integrado ao fluxo do ServiceNow.",
      problem: "Filas de Service Desk N1 acumulam incidentes repetitivos que atrasam o atendimento de demandas críticas. O objetivo é reduzir o tempo médio de resposta (MTTR) automatizando triagem e busca na base de conhecimento.",
      architecture: [
        "Agente de Triagem: classifica categoria, urgência e extrai entidades técnicas da descrição do chamado.",
        "Agente de Pesquisa (RAG): consulta runbooks internos e histórico de incidentes resolvidos para encontrar a causa provável.",
        "Agente de Resolução & Integração: redige passos de solução ou encaminha o ticket enriquecido no fluxo do ServiceNow."
      ],
      tags: ["Python", "Multiagente", "RAG", "ServiceNow", "LLMs"],
      githubUrl: "https://github.com/vitorlage/projetos-portifolio-e-aprendizagem"
    }
  ],

  education: [
    {
      degree: "Bacharelado em Engenharia de Sistemas",
      institution: "UFMG — Universidade Federal de Minas Gerais",
      period: "Em andamento",
      description: "Formação interdisciplinar com foco em modelagem de sistemas complexos, engenharia de software, computação, controle e integração tecnológica."
    },
    {
      degree: "Técnico em Redes de Computadores",
      institution: "CEFET-MG",
      period: "Concluído",
      description: "Base sólida em arquitetura de redes, protocolos TCP/IP, infraestrutura, administração de servidores Linux/Windows e segurança."
    }
  ],

  certificates: [
    {
      name: "Networking & Infraestrutura",
      institution: "Cisco Networking Academy",
      date: "Concluído",
      credentialUrl: ""
    },
    {
      name: "Cursos de Extensão em Tecnologia & Computação",
      institution: "UNICAMP / Extecamp",
      date: "Concluído",
      credentialUrl: ""
    }
  ]
};
