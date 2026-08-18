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

// Substitua estes textos por depoimentos reais autorizados assim que estiverem disponíveis.
export const testimonials = [
  { quote: "Espaço reservado para um relato real sobre acolhimento, segurança e experiência durante o tratamento.", name: "Depoimento real em breve", treatment: "Paciente Leme" },
  { quote: "Aqui poderá entrar a percepção de um paciente sobre o planejamento, a equipe e a naturalidade do resultado.", name: "Depoimento real em breve", treatment: "Paciente Leme" },
  { quote: "Use este espaço para publicar somente avaliações verificadas e autorizadas pelos pacientes da clínica.", name: "Depoimento real em breve", treatment: "Paciente Leme" },
];
