import {
  Activity,
  Bone,
  Braces,
  CircleDot,
  Gem,
  HeartPulse,
  ScanFace,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from "lucide-react";

export const WHATSAPP_URL =
  "https://api.whatsapp.com/send?phone=5512996345460&text=Oii,%20vim%20do%20site!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o.";

export const clinic = {
  name: "Leme Odontologia",
  phone: "(12) 99634-5460",
  instagram: "@lemeodontologia",
  address: "Avenida Francisco Barreto Leme, 633 — Vila São Geraldo, Taubaté - SP",
  responsible: "Gabriel de Faria Corrêa",
  cro: "CROSP 132.037",
  clinicCro: "CRO-CL 025.601",
};

export const navigation = [
  ["Sobre", "#sobre"],
  ["Especialidades", "#especialidades"],
  ["Antes & Depois", "#resultados"],
  ["Depoimentos", "#depoimentos"],
  ["Localização", "#localizacao"],
] as const;

export const stats = [
  { value: "+1.000", label: "sorrisos transformados" },
  { value: "10+", label: "áreas de cuidado" },
  { value: "2", label: "cidades atendidas" },
  { value: "6 dias", label: "por semana com você" },
];

export const specialties = [
  { title: "Implantes dentários", description: "Reposição segura, inclusive com possibilidade de carga imediata após avaliação.", icon: Bone },
  { title: "Clínica geral", description: "Prevenção, restaurações, limpeza e acompanhamento da sua saúde bucal.", icon: Stethoscope },
  { title: "Próteses dentárias", description: "Soluções fixas e removíveis para recuperar função, conforto e confiança.", icon: Gem },
  { title: "Ortodontia", description: "Aparelho fixo e alinhadores transparentes para alinhar dentes e corrigir mordidas.", icon: Braces },
  { title: "Clareamento dental", description: "Clareamento supervisionado para um resultado natural, seguro e duradouro.", icon: Sparkles },
  { title: "Tratamento de canal", description: "Endodontia com precisão para eliminar dor, infecção e preservar o dente.", icon: Activity },
  { title: "Cirurgia oral", description: "Extrações simples e complexas realizadas com planejamento e cuidado.", icon: ShieldCheck },
  { title: "Periodontia", description: "Tratamento da gengiva e dos tecidos de suporte para saúde em todas as idades.", icon: HeartPulse },
  { title: "Dentística", description: "Restaurações estéticas e funcionais, respeitando a anatomia de cada sorriso.", icon: CircleDot },
  { title: "Estética dental", description: "Planejamento individual para valorizar seu sorriso sem apagar sua identidade.", icon: ScanFace },
];

export const testimonials = [
  {
    name: "Nair Eugenia",
    source: "Google",
    quote: "Minha experiência com está clínica Odontológica foi a melhor que já vi, todos os profissionais são de alto padrão, só tenho agradecer. Foram três implantes que realizei, outros procedimentos como restauração, limpeza e clareamento, estou muito satisfeita. Recomendo! Obrigada a todos!",
  },
  {
    name: "Teca Teca",
    source: "Google",
    quote: "Para mim não teve equipe melhor, em qualidade, atendendo tempo do tratamento. Todos muitos simpáticos, sempre prontos a ajudar e resolver. Passei pelo primeiro atendimento e não procurei outro. Parabéns para todos da clínica. Atendimento top!",
  },
  {
    name: "K Eduardo",
    source: "Google",
    quote: "Sensacional, super bem atendido, profissionais de alto nível, me deram uma segurança fantástica, sempre muito prestativos, local muito bem preparado para atendimento, limpo e organizado. Eles também têm uma parceria com uma excelente empresa que produz o material para o tratamento. Recomendo!",
  },
  {
    name: "Isamara Fonseca",
    source: "Google",
    quote: "Precisei de urgência e fui super bem atendida e com o problema solucionado! Equipe totalmente qualificada, ética e simpática! Tratamento exclusivo desde a recepção! Parabéns a todos da equipe Leme.",
  },
  {
    name: "Marcelo Batalioto",
    source: "Google",
    quote: "Foi uma experiência muito positiva. Toda a equipe é acolhedora e gentil. Os profissionais demonstram muita competência. Todo o processo ocorreu com muita transparência, cordialidade e profissionalismo. Recomendo!",
  },
  {
    name: "Luiz Oliveira",
    source: "Google",
    quote: "Fiz implantes na clínica e o atendimento foi nota 10, Dr. Gabriel super atencioso, Dr. Matheus e todas as meninas são super educadas. Indico para todo mundo. Preço TOP!",
  },
  {
    name: "Regina C. De Faria",
    source: "Google",
    quote: "Profissionais dedicados, esperando sempre nos proporcionar conforto e satisfação nos seus trabalhos realizados.",
  },
  {
    name: "Ivanil Landim",
    source: "Google",
    quote: "Bem atendido, bem acolhido por todos os colaboradores, serviço de qualidade, facilidade no pagamento.",
  },
  {
    name: "Laís de Fátima",
    source: "WhatsApp",
    quote: "Leme Odontologia, a experiência que tive superou minhas expectativas, tanto no atendimento pré como pós. Profissionais da maior competência, secretárias de um carinho e simpatia que nos fazem sentir em casa. E o ambiente super limpo, com tecnologia de ponta. Amei tudo, super recomendo, nota 10.",
  },
];
