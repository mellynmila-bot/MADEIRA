export type Project = {
  niche: string;
  name: string;
  city: string;
  line: string;
  from: string;
  to: string;
};

// Projetos de CONCEITO (não são clientes reais; manter a etiqueta "Conceito")
export const PROJECTS: Project[] = [
  { niche: "Restaurante", name: "Maré Alta", city: "Funchal", line: "Menu digital e reservas", from: "#F7EBD3", to: "#C9A24B" },
  { niche: "Alojamento local", name: "Casa do Miradouro", city: "Ponta do Sol", line: "Reservas diretas", from: "#EFE6D6", to: "#B8913A" },
  { niche: "Passeios e experiências", name: "Levada Aventura", city: "Santana", line: "Marcações em 3 idiomas", from: "#E6EFE3", to: "#9DB387" },
  { niche: "Pet shop", name: "Patinhas da Ilha", city: "Funchal", line: "Produtos e banhos", from: "#FBEFD9", to: "#E0A458" },
  { niche: "Clínica", name: "Clínica Bem-Estar", city: "Câmara de Lobos", line: "Marcação de consultas", from: "#EEF2F3", to: "#A9BFC7" },
  { niche: "Barbearia", name: "Barbearia Cedro", city: "Machico", line: "Agenda online", from: "#EDE3D6", to: "#6B5A45" },
  { niche: "Floricultura", name: "Flor da Madeira", city: "Funchal", line: "Encomendas por WhatsApp", from: "#F9E9EA", to: "#D79AA3" },
  { niche: "Serviços funerários", name: "Serenidade", city: "Funchal", line: "Apoio 24h, com respeito", from: "#F0ECE6", to: "#8E8574" },
];

export const WHY_ITEMS = [
  {
    icon: "Search" as const,
    title: "Aparece quando te procuram",
    text: "Quando alguém pesquisa o teu tipo de negócio na tua zona, o site dá-te uma presença que redes sociais sozinhas nem sempre garantem.",
  },
  {
    icon: "ShieldCheck" as const,
    title: "Passa confiança",
    text: "Um site profissional mostra que o teu negócio é sério, organizado e real, antes de o cliente falar contigo.",
  },
  {
    icon: "MessageCircle" as const,
    title: "Mais contactos, menos mensagens perdidas",
    text: "Botão de WhatsApp, mapa, horários e serviços num só sítio. O cliente tem tudo à mão e fala contigo direto.",
  },
  {
    icon: "KeyRound" as const,
    title: "É teu, não depende de algoritmos",
    text: "Redes sociais mudam as regras quando querem. O teu site é um espaço teu, que não depende de alcance nem de arrendamento.",
  },
  {
    icon: "Languages" as const,
    title: "Fala com os turistas na língua deles",
    text: "Versões em português, inglês e alemão ajudam-te a receber melhor quem visita a ilha. (Idiomas conforme combinado.)",
  },
];

export const LOSING_ITEMS = [
  "Clientes que procuram no Google e escolhem quem tem site.",
  "Turistas que querem ver menu, horários ou preços antes de decidir.",
  "Contactos que se perdem porque a informação está espalhada.",
  "Recomendações das IAs, que só citam quem tem informação clara online.",
  "Credibilidade perante quem ainda não te conhece.",
];

export const COMPARISON_ROWS = [
  { label: "Aparece nas pesquisas do Google", social: "Raramente", glow: "Preparado para isso (SEO)" },
  { label: "Pode ser citado pelas IAs", social: "Pouco provável", glow: "Estruturado para isso (GEO/AIO)" },
  { label: "Informação completa num só sítio", social: "Espalhada", glow: "Sim" },
  { label: "Menu, serviços e preços sempre visíveis", social: "Perdem-se no feed", glow: "Sim" },
  { label: "Contacto direto por WhatsApp", social: "Depende de conversa", glow: "Botão em todas as secções" },
  { label: "Imagem profissional", social: "Depende do perfil", glow: "Design premium" },
  { label: "Funciona para turistas (vários idiomas)", social: "Não", glow: "Sim (conforme combinado)" },
  { label: "O espaço é teu", social: "Não", glow: "Sim" },
];

export const AI_PILLARS = [
  {
    num: "01",
    tag: "SEO",
    title: "Otimização para o Google",
    icon: "Search" as const,
    text: "Estrutura, títulos, velocidade e textos pensados para que o Google perceba o teu negócio e o mostre a quem procura na tua zona.",
  },
  {
    num: "02",
    tag: "GEO",
    title: "Otimização para motores generativos",
    icon: "Sparkles" as const,
    text: "Informação clara, objetiva e organizada, para que as IAs consigam perceber quem és, o que fazes e onde estás, e possam citar-te nas respostas.",
  },
  {
    num: "03",
    tag: "AIO",
    title: "Otimização para a IA",
    icon: "Bot" as const,
    text: "Perguntas frequentes, dados estruturados (schema.org) e conteúdo fácil de ler por máquinas, para facilitar que assistentes e pesquisas por IA recomendem o teu negócio.",
  },
];

export const NICHES = [
  { label: "Restaurantes e cafés", icon: "Utensils" as const },
  { label: "Alojamento local", icon: "Home" as const },
  { label: "Passeios e experiências", icon: "Compass" as const },
  { label: "Pet shops e veterinários", icon: "PawPrint" as const },
  { label: "Clínicas e saúde", icon: "Stethoscope" as const },
  { label: "Barbearias e salões", icon: "Scissors" as const },
  { label: "Lojas e comércio local", icon: "Store" as const },
  { label: "Oficinas e serviços", icon: "Wrench" as const },
  { label: "Floristas", icon: "Flower2" as const },
  { label: "Serviços funerários", icon: "HeartHandshake" as const },
  { label: "Eventos e fotografia", icon: "Camera" as const },
  { label: "Profissionais independentes", icon: "Briefcase" as const },
];

export const INCLUDED_ITEMS = [
  "Site profissional e personalizado ao teu negócio",
  "Domínio e alojamento incluídos",
  "Perfeito no telemóvel, tablet e computador",
  "Botão de WhatsApp e mapa de localização",
  "Menu, serviços, galeria e horários",
  "Estrutura SEO + GEO + AIO base",
  "Perguntas frequentes (FAQ) para ajudar clientes e IAs",
  "Versões em PT / EN / DE (conforme combinado)",
  "Entrega rápida: em 24h",
];

export const STEPS = [
  {
    num: "01",
    title: "Falamos",
    text: "Conversamos pelo WhatsApp sobre o teu negócio.",
  },
  {
    num: "02",
    title: "Envias o essencial",
    text: "Nome, fotos, serviços, horários e contactos.",
  },
  {
    num: "03",
    title: "Criamos",
    text: "Desenhamos o teu site com a tua identidade.",
  },
  {
    num: "04",
    title: "Publicamos",
    text: "Revês, ajustamos e o site fica no ar, com domínio e alojamento.",
  },
];

export const FEEDBACKS = [
  {
    name: "Cliente da Glow Sites",
    business: "Estúdio de beleza · Portugal",
    text: "Quando mudei para Portugal sentia que estava a começar do zero e a competir com profissionais que já estavam cá há anos. O site mudou tudo! Uma cliente disse-me que pesquisou no Google, viu o meu site e percebeu na hora a qualidade do meu trabalho. Obrigada pelo trabalho incrível.",
  },
  {
    name: "Tiago Freitas",
    business: "Restaurante · Funchal, Madeira",
    text: "Antes dependíamos só do Instagram e perdíamos imenso tempo a responder às mesmas perguntas sobre horários e ementa. Agora os clientes encontram tudo no site em segundos e já carregam direto no WhatsApp para reservar mesa.",
  },
  {
    name: "Mariana Câmara",
    business: "Alojamento local · Ponta do Sol, Madeira",
    text: "Os hóspedes estrangeiros elogiam sempre a clareza do site em inglês e alemão. Passou outra confiança ao nosso alojamento e ajudou-nos a receber mais contactos diretos sem complicações.",
  },
  {
    name: "Duarte Mendonça",
    business: "Passeios e experiências · Santana, Madeira",
    text: "Não percebo nada de informática e achei que ia dar muito trabalho, mas foi tudo super simples pelo WhatsApp. Em pouco tempo o site estava no ar, leve e impecável no telemóvel.",
  },
];

export const PUBLISHED_FEEDBACKS = FEEDBACKS.filter(
  (f) => !f.name.includes("[[") && !f.business.includes("[[") && !f.text.includes("[[")
);

export const FAQS = [
  {
    q: "Quanto tempo demora a ter o meu site?",
    a: "Depois de recebermos as informações e fotos do teu negócio, o site fica pronto em cerca de 24 horas.",
  },
  {
    q: "O domínio e o alojamento estão incluídos?",
    a: "Sim. Entregamos o site pronto, no ar, com domínio e alojamento incluídos.",
  },
  {
    q: "Preciso de saber de tecnologia?",
    a: "Nada. Falamos por WhatsApp, tu envias as informações e nós tratamos de tudo.",
  },
  {
    q: "O site funciona bem no telemóvel?",
    a: "Sim. Todos os sites são pensados primeiro para telemóvel, que é onde a maioria dos clientes te vai encontrar.",
  },
  {
    q: "Vou aparecer em primeiro no Google?",
    a: "O teu site tem tudo preparado para rankear organicamente no Google: estrutura técnica cuidada, velocidade elevada, adaptação a telemóvel e boas práticas de SEO pensadas para a tua zona e área de negócio. Como o posicionamento orgânico depende também da concorrência, ninguém honesto pode prometer o 1.º lugar imediato — mas entregamos o site pronto para conquistar as melhores posições de forma natural.",
  },
  {
    q: "As IAs vão recomendar o meu negócio?",
    a: "Não há garantias, mas um site claro, completo e bem estruturado facilita muito que as IAs percebam e citem o teu negócio. É para isso que aplicamos GEO e AIO.",
  },
  {
    q: "Tenho de ter uma empresa grande para ter site?",
    a: "Não. Trabalhamos com negócios de todos os tamanhos, de profissionais independentes a lojas e restaurantes.",
  },
  {
    q: "Podem fazer o site em inglês e alemão?",
    a: "Sim, podemos incluir versões em outros idiomas para receberes melhor os visitantes da ilha. Falamos sobre isso na proposta.",
  },
  {
    q: "Posso pedir alterações depois?",
    a: "Sim. Falamos pelo WhatsApp e ajustamos. Combinamos contigo o que está incluído.",
  },
  {
    q: "Como é que começo?",
    a: "Clica em \"Quero o meu site\" e envia uma mensagem com o nome do teu negócio. Respondemos rapidamente.",
  },
];
