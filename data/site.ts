export const navigation = [
  { label: "Estratégia", href: "#estrategia" },
  { label: "Tecnologia", href: "#tecnologia" },
  { label: "Aplicações", href: "#aplicacoes" },
  { label: "Resultados", href: "#resultados" },
  { label: "FAQ", href: "#faq" },
];

export const strategySteps = [
  { number: "01", title: "Diagnóstico", text: "Levantamento do activo, ambiente e processo corrosivo." },
  { number: "02", title: "Projecto", text: "Análise, dimensionamento e definição dos pontos de ancoragem." },
  { number: "03", title: "Instalação", text: "Montagem, configuração e comissionamento do sistema." },
  { number: "04", title: "Monitorização", text: "Medição, relatórios e acompanhamento técnico contínuo." },
];

export const environments = [
  {
    id: "exposto",
    label: "Exposto",
    eyebrow: "Atmosfera industrial",
    title: "Estruturas sob humidade, sais e contaminantes",
    text: "Protecção de coberturas, fachadas, passadiços, equipamentos e estruturas metálicas expostas a ambientes industriais, marítimos ou químicos.",
    items: ["Coberturas e fachadas", "Estruturas de processo", "Pontes e passadiços"],
  },
  {
    id: "enterrado",
    label: "Enterrado",
    eyebrow: "Contacto com solo",
    title: "Activos com acesso limitado e degradação silenciosa",
    text: "Projectos dimensionados de acordo com a continuidade eléctrica, características do activo e condições específicas de instalação.",
    items: ["Tubagens metálicas", "Reservatórios", "Infra-estruturas críticas"],
  },
  {
    id: "submerso",
    label: "Submerso",
    eyebrow: "Ambiente aquático",
    title: "Protecção contínua em meios de elevada agressividade",
    text: "Aplicação em estruturas portuárias, navais e hidráulicas, com configuração técnica para o activo e o ambiente de exposição.",
    items: ["Estacas e defensas", "Embarcações", "Estruturas hidráulicas"],
  },
  {
    id: "acesso",
    label: "Difícil acesso",
    eyebrow: "Operação crítica",
    title: "Menos dependência de intervenções complexas",
    text: "Adequado a locais em que andaimes, plataformas, mergulho ou paragens elevam o custo e o risco da manutenção tradicional.",
    items: ["Altura e confinamento", "Áreas operacionais", "Zonas de acesso condicionado"],
  },
];

export const sectors = [
  "Naval & Portos",
  "Papel & Celulose",
  "Energia",
  "Água & Saneamento",
  "Indústria Pesada",
  "Alimentar & Bebidas",
];

export const evidence = [
  {
    label: "Ambiente C5",
    client: "Sonae MC",
    metric: "> 98%",
    detail: "redução documentada da taxa de corrosão",
    note: "De até 1,5 mm/ano para 0,025 mm/ano no activo monitorizado.",
  },
  {
    label: "Marítimo-industrial",
    client: "Lisnave",
    metric: "69 000 m²",
    detail: "de estruturas metálicas protegidas",
    note: "Coberturas e fachadas em ambiente severo.",
  },
  {
    label: "Equipamento crítico",
    client: "The Navigator Company",
    metric: "+ 18 meses",
    detail: "de protecção contínua acompanhada",
    note: "Ambiente químico e húmido de processo.",
  },
  {
    label: "Acompanhamento",
    client: "Siemens · Atlas Copco · Carris",
    metric: "+ 1 400 dias",
    detail: "de observação técnica",
    note: "Passivação observada e estabilização electroquímica.",
  },
];

export const faqs = [
  {
    question: "A Rustless substitui a pintura?",
    answer: "Não de forma genérica. A pintura continua a ter valor como barreira superficial. A Rustless actua sobre a condição electroquímica do activo, reduzindo a dependência exclusiva dos ciclos de pintura. A estratégia adequada é definida após diagnóstico.",
  },
  {
    question: "Como é dimensionado um projecto?",
    answer: "O dimensionamento considera o tipo de metal, geometria, continuidade eléctrica, ambiente de exposição, estado corrosivo, acessibilidade e criticidade operacional. A partir dessa análise são definidos os módulos, circuitos e pontos de ancoragem.",
  },
  {
    question: "Onde pode ser aplicada a tecnologia?",
    answer: "Em activos metálicos técnica e economicamente enquadráveis, expostos, enterrados, submersos ou de difícil acesso. A aplicabilidade é sempre confirmada por avaliação técnica.",
  },
  {
    question: "Como são comprovados os resultados?",
    answer: "Por um plano de monitorização com indicadores definidos para o activo, que pode incluir leituras de potencial, medições de espessura, registo fotográfico e relatórios técnicos periódicos.",
  },
];

export const comparison = [
  { method: "Pintura / revestimento", action: "Barreira superficial", maintenance: "Ciclos de renovação", rustless: "Complementar" },
  { method: "Galvanização / metalização", action: "Camada metálica protectora", maintenance: "Reparação localizada", rustless: "Complementar" },
  { method: "Protecção catódica", action: "Polarização catódica", maintenance: "Ânodos ou corrente impressa", rustless: "Aplicação distinta" },
  { method: "Rustless", action: "Estabilização electroquímica", maintenance: "Monitorização contínua", rustless: "Estratégia integrada" },
];
