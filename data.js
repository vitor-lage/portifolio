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
    email: "vito9909hugo@gmail.com",
    github: "https://github.com/vitor-lage",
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

  projectCategories: ["Todos", "IA & Agentes", "Infra & Automação", "Redes & Segurança"],

  projects: [
    {
      id: "diagnostico-notebooks",
      title: "Diagnóstico Automatizado de Notebooks Corporativos",
      category: "Infra & Automação",
      categories: ["IA & Agentes", "Infra & Automação"],
      status: "Concluído (v0.8.0)",
      summary: "Sistema em 4 camadas para laudos técnicos de substituição e upgrade de notebooks corporativos, combinando motor determinístico (Python/Pydantic) com Google ADK + Gemini, guardrails de PII, FastAPI e Streamlit.",
      problem: "A avaliação manual de chamados de troca de notebooks consome tempo de Field Services e gera critérios inconsistentes. Este sistema automatiza a análise de inventário (modelo Intune) e gera laudos auditáveis em MD, HTML e PDF, mantendo a decisão final 100% no motor determinístico.",
      architectureTitle: "Arquitetura em 4 Camadas",
      architecture: [
        "Ingestão & Validação: contratos Pydantic para ativo, perfil de uso, política configurável, adapter de inventário Intune (Protocol + Mock), API FastAPI (13 rotas) e interface Streamlit.",
        "Motor Determinístico: fonte única da verdade em Python que avalia requisitos mínimos por perfil (administrativo, analista de dados, desenvolvedor), expansibilidade de RAM, bateria e ciclo de vida.",
        "Camada Cognitiva: mascaramento de PII/segredos antes do prompt, agente Google ADK + Gemini com tool de catálogo, guardrail semântico, memória episódica HITL e fallback automático.",
        "Persistência & Saídas: storage atômico, exportação de laudos em Markdown, HTML e PDF, adapter de Service Desk com hash SHA-256 e suíte de testes com pytest + Docker."
      ],
      tags: ["Python", "Google ADK", "Gemini", "Pydantic", "FastAPI", "Streamlit", "Docker", "Guardrails PII"],
      githubUrl: "https://github.com/vitor-lage/laudos-notebooks-ia"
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
    },
    {
      id: "seguranca-cibernetica-cefet",
      title: "Analista de Segurança Cibernética (Projeto Acadêmico / Laboratorial)",
      category: "Redes & Segurança",
      categories: ["Redes & Segurança"],
      status: "Concluído",
      summary: "Desenvolvimento e análise de um spyware educacional controlado no CEFET-MG, focado em compreender técnicas reais de ataques cibernéticos e fortalecer estratégias de defesa.",
      problem: "Compreender na prática como vetores de ataque reais operam — desde engenharia social até dispositivos físicos maliciosos — é essencial para identificar vulnerabilidades e propor defesas eficazes em ambientes corporativos.",
      architectureTitle: "Principais Atividades",
      architecture: [
        "Desenvolvimento de cenários de ataque utilizando Kali Linux, USB Rubber Ducky e técnicas de engenharia social.",
        "Simulação de coleta de dados e persistência em ambiente laboratorial controlado.",
        "Análise de vetores de ataque, incluindo engenharia social e dispositivos físicos maliciosos.",
        "Estudo de técnicas de evasão de antivírus e mecanismos de detecção.",
        "Implementação de medidas defensivas para mitigação de spyware e ataques similares."
      ],
      results: [
        "Maior compreensão prática do ciclo de ataque (kill chain).",
        "Capacidade de identificar vulnerabilidades reais em ambientes corporativos.",
        "Fortalecimento de habilidades em segurança ofensiva (Red Team) e defensiva (Blue Team)."
      ],
      tags: ["Cibersegurança", "Kali Linux", "USB Rubber Ducky", "Red Team", "Blue Team", "CEFET-MG"],
      githubUrl: ""
    },
    {
      id: "reestruturacao-infra-supermercado",
      title: "Reestruturação de Infraestrutura de TI — Supermercado",
      category: "Infra & Automação",
      categories: ["Infra & Automação", "Redes & Segurança"],
      status: "Concluído",
      summary: "Projeto completo de modernização da infraestrutura de redes de um supermercado, com foco em desempenho, segurança e escalabilidade.",
      problem: "Ambientes de varejo exigem alta disponibilidade e segmentação segura para evitar quedas operacionais, vulnerabilidades de acesso e gargalos que impedem a expansão tecnológica.",
      architectureTitle: "Principais Atividades",
      architecture: [
        "Levantamento de requisitos e diagnóstico da infraestrutura existente.",
        "Planejamento e redesign da arquitetura de rede (topologia, segmentação e organização).",
        "Implementação de VLANs, controle de acesso e melhoria da segurança da rede.",
        "Proposta de monitoramento proativo e gestão centralizada.",
        "Documentação técnica detalhada de todos os processos e soluções."
      ],
      results: [
        "Melhoria na estabilidade e no desempenho da rede.",
        "Redução de vulnerabilidades e maior controle de acesso.",
        "Base estruturada para crescimento e adoção de novas tecnologias (como cloud e automação)."
      ],
      tags: ["Redes de Computadores", "TCP/IP", "VLANs", "Segurança de Rede", "Infraestrutura"],
      githubUrl: ""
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
      name: "Claude Academy: Claude Platform 101",
      institution: "Anthropic",
      date: "Dez. de 2026",
      credentialCode: "0ff5e91313843b3abd4654e57af3209b",
      credentialUrl: ""
    },
    {
      name: "Networking Basics",
      institution: "Cisco",
      date: "Ago. de 2026",
      credentialUrl: ""
    },
    {
      name: "Introduction to Cybersecurity",
      institution: "Cisco",
      date: "Jul. de 2026",
      credentialUrl: ""
    },
    {
      name: "NDG Linux Essentials",
      institution: "Cisco Networking Academy",
      date: "Mar. de 2024",
      credentialUrl: ""
    },
    {
      name: "IX (PTT) Fórum Regional Sudeste",
      institution: "NIC.br — Belo Horizonte/MG",
      date: "Set. de 2023",
      credentialUrl: ""
    }
  ]
};
