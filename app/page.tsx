"use client";

import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { AnimatePresence, motion } from "framer-motion";
import { track } from "@vercel/analytics";
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  Award,
  CalendarCheck,
  ChevronDown,
  Clock3,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  MoveRight,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import Image from "next/image";
import { useCallback, useState } from "react";
import { HeroVisual } from "@/components/hero-visual";
import { clinic, navigation, specialties, stats, testimonials, WHATSAPP_URL } from "./content";

// TODO: substituir por arquivo original em alta resolução fornecido pela clínica.
const CLAREAMENTO_IMAGE = "/images/clareamento.png";
// TODO: substituir por arquivo original em alta resolução fornecido pela clínica.
const NATURALIDADE_IMAGE = "/images/naturalidade.png";

function trackWhatsAppClick(location: string) {
  track("WhatsApp Click", { location });
}

const reveal = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
};

function Logo() {
  return (
    <a href="#inicio" className="logo" aria-label="Leme Odontologia — início">
      <span className="logo-mark">L</span>
      <span>
        <strong>LEME</strong>
        <small>odontologia</small>
      </span>
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Logo />
        <nav className="desktop-nav" aria-label="Navegação principal">
          {navigation.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <a className="button button-small header-cta" href={WHATSAPP_URL} target="_blank" rel="noreferrer" onClick={() => trackWhatsAppClick("header_desktop")}>
          Agendar avaliação
        </a>
        <button className="menu-button" onClick={() => setOpen(true)} aria-label="Abrir menu" aria-expanded={open}>
          <Menu />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div className="mobile-menu" initial={{ opacity: 0, x: "100%" }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: "100%" }} transition={{ duration: 0.3 }}>
            <button onClick={() => setOpen(false)} aria-label="Fechar menu"><X /></button>
            <Logo />
            <nav aria-label="Navegação móvel">
              {navigation.map(([label, href], index) => (
                <a key={href} href={href} onClick={() => setOpen(false)}><span>0{index + 1}</span>{label}</a>
              ))}
            </nav>
            <a className="button" href={WHATSAPP_URL} target="_blank" rel="noreferrer" onClick={() => { trackWhatsAppClick("menu_mobile"); setOpen(false); }}>Agendar pelo WhatsApp</a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: React.ReactNode; text?: string }) {
  return (
    <motion.div className="section-heading" {...reveal}>
      <p className="eyebrow"><span />{eyebrow}</p>
      <h2>{title}</h2>
      {text && <p className="section-copy">{text}</p>}
    </motion.div>
  );
}

function SpecialtyGrid() {
  const [active, setActive] = useState(0);
  return (
    <div className="specialty-grid">
      {specialties.map((item, index) => {
        const Icon = item.icon;
        const expanded = active === index;
        return (
          <button
            key={item.title}
            className={`specialty-card ${expanded ? "is-active" : ""}`}
            onClick={() => setActive(expanded ? -1 : index)}
            aria-expanded={expanded}
          >
            <span className="specialty-card-inner">
              <span className="specialty-icon"><Icon size={22} strokeWidth={1.6} /></span>
              <span className="specialty-title">{item.title}</span>
              <span className="specialty-number">{String(index + 1).padStart(2, "0")}</span>
              <ChevronDown className="specialty-chevron" size={18} />
              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.span key="description" className="specialty-description" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                    {item.description}
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
          </button>
        );
      })}
    </div>
  );
}

function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start", slidesToScroll: 1 }, [Autoplay({ delay: 7800, stopOnInteraction: true })]);
  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  return (
    <div>
      <div className="embla" ref={emblaRef}>
        <div className="embla-container">
          {testimonials.map((item) => (
            <div className="embla-slide" key={item.name}>
              <article className="testimonial-card">
                <div className="quote-mark">“</div>
                <p>{item.quote}</p>
                <footer><span>{item.name}</span><small>via {item.source}</small></footer>
              </article>
            </div>
          ))}
        </div>
      </div>
      <div className="carousel-controls">
        <button onClick={scrollPrev} aria-label="Depoimento anterior"><ArrowLeft /></button>
        <span>Arraste para navegar</span>
        <button onClick={scrollNext} aria-label="Próximo depoimento"><ArrowRight /></button>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main id="inicio">
      <Header />

      <section className="hero section-pad">
        <div className="hero-grain" />
        <div className="container hero-grid">
          <motion.div className="hero-copy" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="eyebrow"><span />Odontologia em Taubaté</p>
            <h1>Seu sorriso.<br /><em>Naturalmente</em> seu.</h1>
            <p className="hero-text">Implantes, estética e cuidado clínico com planejamento individual, segurança e resultados que respeitam quem você é.</p>
            <div className="hero-actions">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="button" onClick={() => trackWhatsAppClick("hero")}><MessageCircle size={19} />Agendar avaliação</a>
              <a href="#especialidades" className="text-link">Conheça os tratamentos <ArrowDownRight size={18} /></a>
            </div>
            <div className="hero-trust">
              <div className="avatar-stack"><span>+1k</span><span><Sparkles size={14} /></span><span><ShieldCheck size={14} /></span></div>
              <p><strong>+1.000 sorrisos</strong><br />transformados com segurança</p>
            </div>
          </motion.div>
          <motion.div className="hero-art" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 0.9 }}>
            <HeroVisual />
          </motion.div>
        </div>
        <div className="hero-side-note">TAUBATÉ · TREMEMBÉ</div>
      </section>

      <section className="stats-bar" aria-label="Números da clínica">
        <div className="container stats-grid">
          {stats.map((stat) => <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
        </div>
      </section>

      <section id="sobre" className="section-pad intro-section">
        <div className="container intro-grid">
          <SectionHeading eyebrow="Um cuidado que começa ouvindo" title={<>Confiança para cuidar.<br /><em>Precisão para transformar.</em></>} />
          <motion.div className="intro-copy" {...reveal}>
            <p>Na Leme Odontologia, cada tratamento começa com uma conversa. Planejamos o seu cuidado de forma individual para unir saúde, função e estética sem resultados artificiais.</p>
            <div className="credential-row">
              <Award size={28} /><p><strong>Responsabilidade técnica</strong><span>{clinic.responsible} · {clinic.cro}</span></p>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="especialidades" className="section-pad specialties-section">
        <div className="container">
          <SectionHeading eyebrow="Especialidades" title={<>Cuidado completo em<br /><em>cada fase do seu sorriso.</em></>} text="Da prevenção à reabilitação, uma equipe preparada para conduzir seu tratamento com clareza e segurança." />
          <SpecialtyGrid />
        </div>
      </section>

      <section id="resultados" className="section-pad result-section">
        <div className="container result-grid">
          <motion.div className="result-image-wrap" {...reveal}>
            <Image src={CLAREAMENTO_IMAGE} alt="Resultado real de clareamento dental apresentado pela Leme Odontologia" fill sizes="(max-width: 768px) 100vw, 48vw" className="result-image" />
            <div className="result-badge"><Sparkles size={18} />Resultado apresentado pela clínica</div>
          </motion.div>
          <div className="result-copy">
            <SectionHeading eyebrow="Antes & depois" title={<>Clarear com segurança é<br /><em>clarear com supervisão.</em></>} />
            <motion.p {...reveal}>Um sorriso mais claro começa com avaliação, diagnóstico e escolha da técnica certa. O objetivo não é criar um branco artificial — é encontrar um resultado harmônico e duradouro.</motion.p>
            <motion.ul {...reveal}>
              <li><ShieldCheck />Avaliação profissional</li>
              <li><Sparkles />Técnica individualizada</li>
              <li><CalendarCheck />Acompanhamento do resultado</li>
            </motion.ul>
            <motion.a {...reveal} href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="text-link gold" onClick={() => trackWhatsAppClick("antes_depois")}>Quero avaliar meu sorriso <MoveRight /></motion.a>
          </div>
        </div>
      </section>

      <section className="editorial-section">
        <Image src={NATURALIDADE_IMAGE} alt="Detalhe de resultado odontológico com aparência natural" fill sizes="100vw" className="editorial-image" />
        <div className="editorial-overlay" />
        <div className="container editorial-content">
          <motion.p className="eyebrow light" {...reveal}><span />Estética com intenção</motion.p>
          <motion.h2 {...reveal}>Naturalidade<br />não acontece por acaso.</motion.h2>
          <motion.div className="editorial-bottom" {...reveal}>
            <p>Ela é planejada. Cada proporção, textura e escolha clínica é pensada para que o resultado pareça pertencer a você desde sempre.</p>
            <span>Naturalidade é o projeto.</span>
          </motion.div>
        </div>
      </section>

      <section className="section-pad team-section">
        <div className="container team-card">
          <motion.div className="team-number" {...reveal}>01</motion.div>
          <motion.div className="team-copy" {...reveal}>
            <p className="eyebrow"><span />Responsável técnico</p>
            <h2>Gabriel de Faria Corrêa</h2>
            <p className="team-role">Cirurgião-dentista · {clinic.cro}</p>
            <p>Atendimento responsável, planejamento cuidadoso e uma relação transparente em todas as etapas do tratamento.</p>
          </motion.div>
          <motion.div className="team-seal" {...reveal}><ShieldCheck /><span>Segurança<br />em primeiro lugar</span></motion.div>
        </div>
      </section>

      <section id="depoimentos" className="section-pad testimonial-section">
        <div className="container">
          <div className="testimonial-heading-row">
            <SectionHeading eyebrow="Experiências" title={<>Quem cuida do sorriso<br /><em>também cuida de histórias.</em></>} />
            <p className="placeholder-note">Avaliações reais compartilhadas pela clínica via Google e WhatsApp.</p>
          </div>
          <Testimonials />
        </div>
      </section>

      <section id="localizacao" className="section-pad location-section">
        <div className="container location-grid">
          <div className="location-copy">
            <SectionHeading eyebrow="Sempre perto de você" title={<>Seu novo sorriso<br /><em>começa aqui.</em></>} />
            <div className="location-item"><MapPin /><p><strong>Endereço</strong><span>{clinic.address}</span></p></div>
            <div className="location-item"><Clock3 /><p><strong>Horários</strong><span>Segunda a sexta: 09:00 às 18:00<br />Sábado: 09:00 às 13:00</span></p></div>
            <a className="button button-outline" href="https://www.google.com/maps/search/?api=1&query=Avenida+Francisco+Barreto+Leme+633+Taubate+SP" target="_blank" rel="noreferrer">Como chegar <MoveRight /></a>
          </div>
          <motion.div className="map-wrap" {...reveal}>
            <iframe title="Mapa da Leme Odontologia" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Avenida%20Francisco%20Barreto%20Leme%2C%20633%2C%20Taubat%C3%A9%20SP&output=embed" />
          </motion.div>
        </div>
      </section>

      <section className="final-cta">
        <div className="container final-cta-inner">
          <p className="eyebrow light"><span />Seu momento</p>
          <h2>Vamos cuidar do seu sorriso?</h2>
          <p>Converse com a equipe e agende sua avaliação.</p>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="button button-light" onClick={() => trackWhatsAppClick("cta_final")}><MessageCircle />Agendar pelo WhatsApp</a>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-grid">
          <div><Logo /><p>Odontologia com planejamento,<br />segurança e naturalidade.</p></div>
          <div><strong>Contato</strong><a href={WHATSAPP_URL} target="_blank" rel="noreferrer" onClick={() => trackWhatsAppClick("footer_contact")}>{clinic.phone}</a><a href="https://instagram.com/lemeodontologia" target="_blank" rel="noreferrer"><Instagram />{clinic.instagram}</a></div>
          <div><strong>Clínica</strong><p>{clinic.address}</p><p>{clinic.cro}<br />{clinic.clinicCro}</p></div>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} Leme Odontologia</span><span>Resultados variam de acordo com cada caso. Avaliação profissional necessária.</span></div>
      </footer>

      <a className="whatsapp-float" href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="Agendar avaliação pelo WhatsApp" onClick={() => trackWhatsAppClick("floating_button")}><MessageCircle /><span>Agendar</span></a>
    </main>
  );
}
