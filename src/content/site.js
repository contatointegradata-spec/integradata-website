// =============================================================
// CONTEÚDO DO SITE — edite os textos aqui.
// Os componentes apenas leem este arquivo. Ícones disponíveis:
// veja src/components/ui/Icon.vue
// =============================================================

export const company = {
  name: 'Integradata',
  tagline: 'Automação, software e dados',
  email: 'contatointegradata@gmail.com',
  whatsappDisplay: '(34) 99246-5078',
  city: 'Patos de Minas - MG',
}

export const nav = [
  { label: 'Serviços', href: '#servicos' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Portfólio', href: '#portfolio' },
  { label: 'Contato', href: '#contato' },
]

export const header = {
  clientAreaLabel: 'Área do cliente',
  clientAreaDisabledHint: 'Área do cliente em breve',
}

export const hero = {
  eyebrow: 'Automação para clínicas, comércios e pequenas empresas',
  title: 'Automação que economiza seu tempo',
  titleHighlight: 'e faz sua empresa vender mais.',
  subtitle:
    'Tiro do seu dia as tarefas repetitivas: atendimento no WhatsApp, agendamentos, confirmações e relatórios. Você foca no cliente, a automação cuida do resto.',
  primaryCta: 'Falar no WhatsApp',
  secondaryCta: 'Ver o que posso automatizar',
  secondaryHref: '#dores',
  whatsappMessage: 'Olá! Vim pelo site da Integradata e quero entender o que dá para automatizar na minha empresa.',
  highlights: ['n8n', 'WhatsApp', 'Integrações', 'Relatórios'],
}

// Bloco com o vídeo institucional (gerado por scripts/video/record.mjs).
export const showcase = {
  id: 'em-acao',
  eyebrow: 'Integradata em ação',
  title: 'Do fluxo de automação ao site no ar',
  text: 'Automação com n8n e WhatsApp, software sob medida e dados trabalhando juntos: da mensagem do cliente ao relatório na sua mão.',
  cta: 'Ver projetos',
  ctaHref: '#portfolio',
}

export const pains = {
  id: 'dores',
  eyebrow: 'Isso parece familiar?',
  title: 'Tarefas manuais estão custando tempo e dinheiro',
  subtitle: 'Se algum desses pontos acontece na sua empresa, dá para automatizar.',
  items: [
    {
      icon: 'clock',
      title: 'Falta de tempo',
      text: 'O dia acaba e você passou horas copiando dados, respondendo as mesmas perguntas e conferindo planilhas.',
    },
    {
      icon: 'chat',
      title: 'WhatsApp bagunçado',
      text: 'Mensagens se perdem, clientes esperam resposta e ninguém sabe quem já foi atendido.',
    },
    {
      icon: 'calendar',
      title: 'Agendamentos e confirmações manuais',
      text: 'Marcar, lembrar e confirmar horário um por um, e ainda assim lidar com faltas e buracos na agenda.',
    },
    {
      icon: 'report',
      title: 'Relatórios feitos à mão',
      text: 'Juntar números de vários lugares para entender o mês toma tempo e chega tarde para decidir.',
    },
  ],
}

export const services = {
  id: 'servicos',
  eyebrow: 'Serviços',
  title: 'Da automação ao software completo',
  subtitle: 'Começo pelo que traz retorno mais rápido e evoluo com você conforme a empresa cresce.',
  featured: {
    icon: 'bolt',
    badge: 'Carro-chefe',
    title: 'Automação de processos',
    text: 'Fluxos com n8n e WhatsApp que trabalham por você: atendimento inicial, agendamentos, confirmações, lembretes, follow-up, integração entre sistemas e envio automático de relatórios.',
    bullets: [
      'Atendimento e triagem no WhatsApp',
      'Agendamentos, confirmações e lembretes',
      'Integração entre planilhas, CRM e sistemas',
      'Relatórios enviados automaticamente',
    ],
  },
  items: [
    {
      icon: 'code',
      title: 'Desenvolvimento de software',
      text: 'Aplicações web e mobile sob medida, sistemas internos e painéis feitos para o jeito que a sua empresa trabalha.',
    },
    {
      icon: 'compass',
      title: 'Consultoria',
      text: 'Mapeamento de processos e escolha das ferramentas certas antes de investir. Clareza sobre o que automatizar primeiro.',
    },
    {
      icon: 'chart',
      title: 'Análise de dados',
      text: 'Relatórios e dashboards que organizam seus números e mostram o que está funcionando.',
    },
    {
      icon: 'rocket',
      title: 'Growth marketing tech',
      text: 'Captação e nutrição de leads, integrações com anúncios e automações de marketing conectadas ao seu funil.',
    },
  ],
}

export const howItWorks = {
  id: 'como-funciona',
  eyebrow: 'Como funciona',
  title: 'Um processo simples, do diagnóstico ao resultado',
  steps: [
    {
      title: 'Diagnóstico',
      text: 'Conversamos sobre a rotina da sua empresa e identifico onde está o maior desperdício de tempo.',
    },
    {
      title: 'Proposta',
      text: 'Você recebe um plano claro: o que será automatizado, prazo e investimento.',
    },
    {
      title: 'Implantação',
      text: 'Construo, testo e coloco no ar, com treinamento para a sua equipe usar no dia a dia.',
    },
    {
      title: 'Acompanhamento',
      text: 'Monitoro, ajusto e sugiro as próximas melhorias conforme os resultados aparecem.',
    },
  ],
}

// TODO: revisar os textos do portfólio e adicionar prints reais (campo `image`).
// Coloque as imagens em src/assets/portfolio/ e importe aqui, ex.:
//   import thyfiaImg from '../assets/portfolio/thyfia.webp'
//   image: thyfiaImg,
export const portfolio = {
  id: 'portfolio',
  eyebrow: 'Portfólio',
  title: 'Projetos que já estão rodando',
  subtitle: 'Alguns trabalhos de automação e software que desenvolvi.',
  items: [
    {
      icon: 'robot',
      title: 'ThyfIA',
      category: 'Plataforma de automação',
      text: 'Plataforma de automação para afiliados, que centraliza e automatiza tarefas repetitivas da rotina de divulgação de produtos.',
      tags: ['Automação', 'Plataforma web', 'Afiliados'],
      image: null, // TODO: print real
    },
    {
      icon: 'leaf',
      title: 'Relatórios via WhatsApp para o agro',
      category: 'Automação de relatórios',
      text: 'Automação que gera e envia relatórios pelo WhatsApp, levando as informações do campo até quem decide sem trabalho manual.',
      tags: ['WhatsApp', 'n8n', 'Relatórios'],
      image: null, // TODO: print real
    },
    {
      icon: 'share',
      title: 'Automação de ofertas multicanal',
      category: 'Automação de marketing',
      text: 'Fluxo que captura ofertas e publica automaticamente em vários canais, mantendo a divulgação constante sem esforço manual.',
      tags: ['Multicanal', 'Integrações', 'Growth'],
      image: null, // TODO: print real
    },
  ],
}

export const contact = {
  id: 'contato',
  eyebrow: 'Contato',
  title: 'Vamos descobrir o que dá para automatizar na sua empresa?',
  subtitle: 'Preencha o formulário ou chame direto no WhatsApp. Respondo pessoalmente.',
  businessTypes: [
    'Clínica de estética',
    'Clínica / consultório de saúde',
    'Comércio / loja',
    'Prestador de serviços',
    'Agronegócio',
    'Outro',
  ],
  labels: {
    name: 'Nome',
    whatsapp: 'WhatsApp',
    businessType: 'Tipo de negócio',
    message: 'Mensagem',
    submit: 'Enviar mensagem',
    sending: 'Enviando...',
  },
  placeholders: {
    name: 'Seu nome',
    whatsapp: '(34) 99999-9999',
    businessType: 'Selecione',
    message: 'Conte um pouco da sua rotina e o que toma mais tempo hoje.',
  },
  success: 'Mensagem enviada! Vou te chamar no WhatsApp em breve.',
  error: 'Não foi possível enviar pelo site agora. Envie pelo WhatsApp: sua mensagem já vai preenchida.',
  whatsappOpened: 'Abrimos o WhatsApp com a sua mensagem preenchida. É só tocar em enviar.',
  whatsappCta: 'Enviar pelo WhatsApp',
  whatsappIntro: 'Olá! Vim pelo site da Integradata.',
  privacy: 'Seus dados são usados apenas para retornar o seu contato.',
}

// TODO: substituir pelos links reais das redes sociais.
export const social = [
  { label: 'Instagram', icon: 'instagram', href: '#' },
  { label: 'LinkedIn', icon: 'linkedin', href: '#' },
  { label: 'GitHub', icon: 'github', href: '#' },
]

export const footer = {
  description: 'Automação, desenvolvimento de software e dados para empresas que querem trabalhar menos no operacional e crescer mais.',
}
