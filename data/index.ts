export interface Cut {
  id: number;
  name: string;
  description: string;
  image: string;
  tag: string;
}

export interface Testimonial {
  id: number;
  name: string;
  rating: number;
  comment: string;
  initial: string;
}

export interface Step {
  number: string;
  title: string;
  description: string;
}

export interface Stat {
  value: string;
  label: string;
  prefix?: string;
  suffix?: string;
  numericValue: number;
}

export const cuts: Cut[] = [
  {
    id: 1,
    name: "Degradê Clássico",
    description: "Transição suave e precisa, acabamento limpo e estilo atemporal.",
    image:
      "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&q=80",
    tag: "Clássico",
  },
  {
    id: 2,
    name: "Low Fade",
    description: "Laterais bem definidas com degradê baixo. Elegância discreta.",
    image:
      "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=600&q=80",
    tag: "Moderno",
  },
  {
    id: 3,
    name: "Corte Social Moderno",
    description: "Perfeito para o ambiente corporativo sem abrir mão do estilo.",
    image:
      "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=600&q=80",
    tag: "Social",
  },
  {
    id: 4,
    name: "Skin Fade",
    description: "Zero na pele com progressão precisa. Acabamento impecável.",
    image:
      "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=600&q=80",
    tag: "Arrojado",
  },
  {
    id: 5,
    name: "Undercut Texturizado",
    description: "Volume no topo com laterais curtas. Personalidade e atitude.",
    image:
      "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=600&q=80",
    tag: "Estilo",
  },
  {
    id: 6,
    name: "High Top Fade",
    description: "Alto contraste com volume estruturado. Para quem quer se destacar.",
    image:
      "https://images.unsplash.com/photo-1634302086765-5399b04a5ff0?w=600&q=80",
    tag: "Premium",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Lucas M.",
    rating: 5,
    comment:
      "Melhor barbearia do bairro, sem dúvida. A Andreia tem uma atenção aos detalhes que nenhum outro lugar tem. Saí daqui outro cara.",
    initial: "L",
  },
  {
    id: 2,
    name: "Rafael S.",
    rating: 5,
    comment:
      "Fui indicado por um amigo e não me arrependo. O ambiente é acolhedor, o atendimento é impecável e o resultado superou minhas expectativas.",
    initial: "R",
  },
  {
    id: 3,
    name: "Gabriel T.",
    rating: 5,
    comment:
      "A Andreia entende exatamente o que você quer. Expliquei minha ideia e ela trouxe ainda melhor do que eu imaginei. Virei cliente fixo.",
    initial: "G",
  },
  {
    id: 4,
    name: "João P.",
    rating: 5,
    comment:
      "Profissionalismo de alto nível. Cada detalhe é tratado com cuidado. O melhor corte que já tive na vida. Recomendo muito.",
    initial: "J",
  },
  {
    id: 5,
    name: "Carlos A.",
    rating: 5,
    comment:
      "Ambiente top, atendimento humanizado e resultado perfeito. A Andreia é referência aqui no Fazenda da Juta com toda razão.",
    initial: "C",
  },
];

export const steps: Step[] = [
  {
    number: "01",
    title: "Entre em contato",
    description:
      "Mande uma mensagem pelo WhatsApp e converse diretamente com a Andreia sobre o que você quer.",
  },
  {
    number: "02",
    title: "Escolha o horário",
    description:
      "Selecione o melhor horário para você. Agenda flexível para encaixar na sua rotina.",
  },
  {
    number: "03",
    title: "Faça seu corte",
    description:
      "Chegue, relaxe e deixe a Andreia transformar seu visual com precisão e cuidado.",
  },
  {
    number: "04",
    title: "Saia renovado",
    description:
      "Vá embora com autoestima nas alturas e um corte que faz você ser notado onde chegar.",
  },
];

export const stats: Stat[] = [
  {
    value: "+500",
    label: "Cortes realizados",
    suffix: "+",
    numericValue: 500,
  },
  {
    value: "100%",
    label: "Dedicação",
    suffix: "%",
    numericValue: 100,
  },
  {
    value: "+200",
    label: "Clientes satisfeitos",
    suffix: "+",
    numericValue: 200,
  },
];

export const WHATSAPP_NUMBER = "5511940410953";
export const WHATSAPP_MESSAGE =
  "Olá, Andreia! Vi seu site e gostaria de agendar um horário.";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
