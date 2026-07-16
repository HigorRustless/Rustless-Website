export type Environment = {
  slug: string;
  index: string;
  name: string;
  short: string;
  title: string;
  description: string;
  challenges: string[];
  applications: string[];
  criteria: string[];
  image: string;
};

export type Sector = {
  slug: string;
  index: string;
  name: string;
  statement: string;
  description: string;
  assets: string[];
  pressures: string[];
  approach: string[];
};

export type Project = {
  slug: string;
  client: string;
  context: string;
  environment: string;
  metric: string;
  metricLabel: string;
  summary: string;
  challenge: string;
  response: string;
  verification: string[];
  image: string;
};

export const environments: Environment[] = [
  {
    slug: "exposto",
    index: "01",
    name: "Exposto",
    short: "Atmosfera industrial, marítima ou química",
    title: "Estruturas que perdem espessura enquanto permanecem em operação.",
    description: "Proteção de ativos sujeitos a humidade, sais, contaminantes e ciclos térmicos, onde a renovação permanente de revestimentos não resolve isoladamente o risco acumulado.",
    challenges: ["Degradação de revestimentos", "Geometrias complexas", "Acessos em altura", "Operação sem paragem"],
    applications: ["Coberturas e fachadas", "Passadiços e plataformas", "Estruturas de processo", "Pontes, gruas e equipamentos"],
    criteria: ["Continuidade elétrica", "Condição superficial", "Classe de exposição", "Criticidade operacional"],
    image: "/images/cimpor-plant.jpg",
  },
  {
    slug: "enterrado",
    index: "02",
    name: "Enterrado",
    short: "Contacto com solo e acesso condicionado",
    title: "Degradação silenciosa, acesso limitado e elevada consequência de falha.",
    description: "O projeto considera a geometria, o solo, a continuidade elétrica e a relação do ativo com outras estruturas metálicas para definir um enquadramento tecnicamente defensável.",
    challenges: ["Inspeção limitada", "Heterogeneidade do solo", "Correntes interferentes", "Falhas pouco visíveis"],
    applications: ["Tubagens metálicas", "Reservatórios", "Fundações", "Infraestruturas críticas"],
    criteria: ["Resistividade do meio", "Isolamento elétrico", "Ligações metálicas", "Acessibilidade a pontos"],
    image: "/images/case-2022-a.jpg",
  },
  {
    slug: "submerso",
    index: "03",
    name: "Submerso",
    short: "Meio aquático, portuário e naval",
    title: "A água mantém o processo ativo. A proteção tem de permanecer contínua.",
    description: "Aplicações em ambientes de elevada condutividade, com configuração orientada ao ativo, à zona de maré e à continuidade da estrutura metálica.",
    challenges: ["Salinidade e maré", "Bioincrustação", "Acesso subaquático", "Pares galvânicos"],
    applications: ["Estacas e defensas", "Estruturas portuárias", "Embarcações", "Equipamento hidráulico"],
    criteria: ["Condutividade da água", "Metais acoplados", "Área molhada", "Regime operacional"],
    image: "/images/case-industrial-b.jpg",
  },
  {
    slug: "dificil-acesso",
    index: "04",
    name: "Difícil acesso",
    short: "Altura, confinamento e áreas operacionais",
    title: "Quando o acesso custa mais do que o próprio tratamento.",
    description: "A proteção contínua reduz a dependência exclusiva de intervenções que exigem andaimes, plataformas, mergulho, isolamento ou paragens complexas.",
    challenges: ["Andaimes e plataformas", "Espaços confinados", "Risco de intervenção", "Janela operacional curta"],
    applications: ["Torres e coberturas", "Interiores de processo", "Zonas portuárias", "Equipamentos em produção"],
    criteria: ["Plano de acesso", "Pontos de ancoragem", "Manutenção segura", "Monitorização remota"],
    image: "/images/field-team.jpg",
  },
];

export const sectors: Sector[] = [
  {
    slug: "naval-portos", index: "01", name: "Naval & Portos", statement: "Preservar infraestrutura em contacto permanente com sal, água e operação pesada.",
    description: "Estruturas portuárias e navais combinam agressividade ambiental, dificuldade de acesso e elevados custos indiretos de intervenção.",
    assets: ["Estacas, defensas e cais", "Gruas e pórticos", "Embarcações e estruturas flutuantes", "Edifícios marítimo-industriais"],
    pressures: ["Salinidade", "Zona de maré", "Pares galvânicos", "Acesso subaquático"],
    approach: ["Mapear continuidade e zonas de exposição", "Dimensionar circuitos por área e geometria", "Integrar inspeção visual e medições", "Acompanhar a estabilização no tempo"],
  },
  {
    slug: "papel-celulose", index: "02", name: "Papel & Celulose", statement: "Proteger equipamentos críticos onde humidade, químicos e continuidade produtiva coexistem.",
    description: "Processos húmidos e químicos aceleram a corrosão e tornam as paragens de manutenção particularmente dispendiosas.",
    assets: ["Torres e equipamentos de processo", "Caixas de chegada", "Passadiços e plataformas", "Estruturas em áreas químicas"],
    pressures: ["Humidade contínua", "Agentes químicos", "Temperatura", "Paragens restritas"],
    approach: ["Identificar circuitos e interfaces metálicas", "Projetar durante janela operacional", "Instalar por fases quando necessário", "Monitorizar sem interferir no processo"],
  },
  {
    slug: "energia", index: "03", name: "Energia", statement: "Disponibilidade e integridade para ativos que não podem falhar.",
    description: "Infraestruturas energéticas exigem rastreabilidade, compatibilidade elétrica e implementação articulada com a operação.",
    assets: ["Geradores e grupos eletrogéneos", "Estruturas de suporte", "Tubagens e reservatórios", "Equipamento auxiliar"],
    pressures: ["Operação contínua", "Ambientes exteriores", "Vibração", "Criticidade do ativo"],
    approach: ["Avaliar compatibilidade e continuidade", "Segmentar zonas de proteção", "Configurar módulos por circuito", "Documentar o comportamento do ativo"],
  },
  {
    slug: "agua-saneamento", index: "04", name: "Água & Saneamento", statement: "Gerir corrosão em ambientes húmidos, químicos e de serviço público essencial.",
    description: "ETA, ETAR e redes hidráulicas concentram humidade, químicos e ativos com longa vida de projeto.",
    assets: ["Pontes e passadiços", "Bombas e tubagens", "Casas químicas", "Estruturas hidráulicas"],
    pressures: ["Humidade", "Cloretos e químicos", "Imersão", "Continuidade de serviço"],
    approach: ["Caracterizar o meio e o ativo", "Definir zonas e pontos de controlo", "Compatibilizar com revestimentos", "Estabelecer indicadores de acompanhamento"],
  },
  {
    slug: "industria-pesada", index: "05", name: "Indústria Pesada", statement: "Converter manutenção recorrente numa estratégia de preservação do ativo.",
    description: "Siderurgia, cimento, metalurgia e logística pesada expõem estruturas a poeiras, humidade, químicos e carga operacional.",
    assets: ["Estruturas fabris", "Transportadores", "Gruas e equipamentos", "Coberturas e fachadas"],
    pressures: ["Abrasão", "Contaminantes", "Altura", "Grandes áreas"],
    approach: ["Priorizar ativos por criticidade", "Dimensionar de forma modular", "Instalar sem perda de continuidade", "Escalar após validação"],
  },
  {
    slug: "alimentar-bebidas", index: "06", name: "Alimentar & Bebidas", statement: "Proteger estruturas sem acrescentar químicos ao processo.",
    description: "Humidade, lavagem, ambientes frigoríficos e exigência sanitária condicionam os métodos convencionais de manutenção.",
    assets: ["Estruturas frigoríficas", "Coberturas e suportes", "Equipamentos exteriores", "Áreas de lavagem"],
    pressures: ["Condensação", "Lavagem frequente", "Variação térmica", "Higiene operacional"],
    approach: ["Separar zonas e materiais", "Evitar interferência no processo", "Projetar proteção mecânica", "Acompanhar por inspeções periódicas"],
  },
];

export const projects: Project[] = [
  {
    slug: "sonae-mc", client: "Sonae MC", context: "Estrutura metálica de instalação comercial", environment: "Ambiente C5", metric: ">98%", metricLabel: "redução documentada da taxa de corrosão",
    summary: "Aplicação e acompanhamento técnico em estrutura metálica exposta a ambiente de elevada agressividade.",
    challenge: "A estrutura apresentava exposição severa e necessidade de reduzir a dependência de ciclos recorrentes de manutenção.",
    response: "Dimensionamento de proteção eletrónica anódica por zonas, instalação de centrais e pontos de ancoragem, seguida de monitorização técnica.",
    verification: ["Taxa de referência sem proteção: até 1,5 mm/ano", "Taxa documentada com Rustless: 0,025 mm/ano", "Acompanhamento por inspeção e medições"],
    image: "/images/case-industrial-a.jpg",
  },
  {
    slug: "lisnave", client: "Lisnave", context: "Estruturas de edifícios industriais", environment: "Marítimo-industrial severo", metric: "69 000 m²", metricLabel: "de estruturas metálicas protegidas",
    summary: "Proteção modular de coberturas e fachadas numa infraestrutura naval de grande escala.",
    challenge: "Grandes áreas metálicas, ambiente marítimo-industrial e elevado impacto operacional dos acessos e intervenções convencionais.",
    response: "Segmentação do ativo, distribuição por centrais anticorrosivas e implementação de plano de acompanhamento técnico.",
    verification: ["47 000 m² de coberturas", "22 000 m² de fachadas", "Provetes comparativos e registos periódicos"],
    image: "/images/field-technician.jpg",
  },
  {
    slug: "navigator", client: "The Navigator Company", context: "Equipamento crítico de processo", environment: "Químico e húmido", metric: "+18 meses", metricLabel: "de proteção contínua acompanhada",
    summary: "Intervenção sobre equipamento de processo em ambiente húmido e químico, articulada com janelas operacionais.",
    challenge: "Processo corrosivo ativo num equipamento cuja disponibilidade influencia diretamente a continuidade produtiva.",
    response: "Projeto faseado, instalação configurada e verificação do comportamento eletroquímico durante a operação.",
    verification: ["Estabilização do processo corrosivo ativo", "Acompanhamento em paragens programadas", "Registo de evolução técnica"],
    image: "/images/cimpor-plant.jpg",
  },
  {
    slug: "carris", client: "Siemens · Atlas Copco · Carris", context: "Gerador de operação crítica", environment: "Exposição atmosférica", metric: "+1 400 dias", metricLabel: "de acompanhamento técnico",
    summary: "Proteção aplicada a equipamento com corrosão ativa inicial e acompanhamento prolongado.",
    challenge: "Preservar compartimentos, portas e interfaces metálicas num equipamento sujeito a exposição exterior e necessidade de disponibilidade.",
    response: "Instalação da solução, reforço da continuidade em elementos móveis e inspeções de acompanhamento.",
    verification: ["Passivação observada", "Estabilização eletroquímica", "Acompanhamento superior a 1 400 dias"],
    image: "/images/case-2022-b.jpg",
  },
];

export const processSteps = [
  ["01", "Diagnóstico", "Ativo, ambiente, materiais, corrosão e criticidade."],
  ["02", "Engenharia", "Zonas, circuitos, módulos e pontos de ancoragem."],
  ["03", "Implementação", "Instalação, configuração e comissionamento."],
  ["04", "Evidência", "Medições, inspeções, relatórios e acompanhamento."],
];

export const glossary = [
  ["Passivação", "Formação ou estabilização de uma condição superficial que reduz a progressão da reação corrosiva."],
  ["Distribuição de Potencial (mA)", "Aplicação configurada através de circuitos e pontos de ancoragem definidos em projeto."],
  ["Ponto de ancoragem", "Interface física de ligação do circuito à estrutura metálica."],
  ["Central Anticorrosiva", "Conjunto que integra módulos eletrónicos configurados para as zonas de proteção."],
  ["Ativo crítico", "Estrutura ou equipamento cuja falha produz impacto relevante na segurança, produção ou continuidade."],
  ["Taxa de corrosão", "Velocidade de perda de material ao longo do tempo, normalmente expressa em espessura por ano."],
];
