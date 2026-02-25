import { 
  Zap, 
  ShieldCheck, 
  TrendingUp, 
  Users, 
  ArrowRight, 
  CheckCircle2, 
  Star,
  Menu,
  X,
  ChevronRight,
  PhoneCall,
  Clock,
  FileText,
  CreditCard
} from "lucide-react";
import { motion } from "motion/react";
import { FloatingHeader } from "@/components/ui/floating-header";
import { LetsWorkTogether } from "@/components/ui/lets-work-section";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import HowWeWork from "./pages/HowWeWork";
import OurOffer from "./pages/OurOffer";
import Company from "./pages/Company";
import DemoHeader from "./pages/DemoHeader";

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-brand-paper">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-stone/20 -skew-x-12 translate-x-1/4 -z-10" />
      
      <div className="content-wrapper grid lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-brand-primary text-brand-stone px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-8">
            Der Nr. 1 Business Partner für Elektromeister
          </div>
          <h1 className="text-brand-primary leading-[1.05]">
            Mehr Zeit für <br />
            <span className="text-brand-secondary/40 italic font-light">echtes Handwerk.</span>
          </h1>
          <p className="mt-8 text-xl text-brand-primary/70 max-w-lg leading-relaxed font-medium">
            Wir übernehmen die Bürokratie, sichern Ihre Finanzierung und bringen Ihren Elektrobetrieb digital auf das nächste Level.
          </p>
          
          <div className="mt-12 flex flex-col sm:flex-row gap-5">
            <button className="btn bg-brand-primary text-brand-stone text-lg px-10 py-5 rounded-full font-bold shadow-lg shadow-brand-primary/20 hover:scale-105 transition-transform">
              Jetzt unverbindlich anfragen
            </button>
            <div className="flex items-center gap-4 px-2">
              <div className="flex -space-x-3">
                {[1, 2, 3].map(i => (
                  <img 
                    key={i}
                    src={`https://picsum.photos/seed/elec${i}/60/60`} 
                    alt="Meister" 
                    className="w-12 h-12 rounded-full border-4 border-brand-paper object-cover"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <div>
                <p className="text-sm font-black text-brand-primary">4.9/5 Sterne</p>
                <p className="text-xs font-bold text-brand-primary/40 uppercase tracking-tighter">von 500+ Meistern</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl aspect-[5/4] border-[12px] border-white">
            <img 
              src="https://picsum.photos/seed/elektro-hero/1200/960" 
              alt="Elektromeister Planung" 
              className="object-cover w-full h-full"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-brand-primary/10" />
          </div>
          
          {/* Floating Card */}
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-8 -left-8 bg-white p-6 rounded-3xl shadow-2xl border border-brand-stone/30 max-w-[240px]"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-brand-emphasis p-3 rounded-2xl">
                <TrendingUp className="text-brand-primary w-6 h-6" />
              </div>
              <p className="font-black text-brand-primary leading-tight">Umsatz-Prognose +45%</p>
            </div>
            <p className="text-xs font-medium text-brand-primary/50">Durch optimierte Prozesse und digitale Projektverwaltung.</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const BentoGrid = () => {
  const features = [
    {
      title: "Material-Vorfinanzierung",
      desc: "Großprojekte ohne Liquiditätsengpässe stemmen. Wir finanzieren Ihren Materialeinkauf vor.",
      icon: <CreditCard className="w-8 h-8" />,
      color: "bg-brand-stone text-brand-primary",
      size: "lg:col-span-8 lg:row-span-2"
    },
    {
      title: "Digitale Buchhaltung",
      desc: "Direkte DATEV-Schnittstelle und automatisierte Belegprüfung.",
      icon: <FileText className="w-6 h-6" />,
      color: "bg-white text-brand-primary",
      size: "lg:col-span-4 lg:row-span-1"
    },
    {
      title: "VOB-Konforme Rechnungen",
      desc: "Rechtssichere Abrechnung für öffentliche und private Auftraggeber.",
      icon: <ShieldCheck className="w-6 h-6" />,
      color: "bg-white text-brand-primary",
      size: "lg:col-span-4 lg:row-span-1"
    },
    {
      title: "Projekt-Management",
      desc: "Alle Baustellen, Termine und Mitarbeiter im digitalen Überblick.",
      icon: <Users className="w-8 h-8" />,
      color: "bg-brand-primary text-brand-stone",
      size: "lg:col-span-8 lg:row-span-2"
    }
  ];

  return (
    <section id="loesungen" className="py-20 md:py-32 bg-brand-paper">
      <div className="content-wrapper">
        <div className="max-w-3xl mb-16 md:mb-24">
          <h2 className="mb-6 text-brand-primary">Die Schaltzentrale für Ihren <br /> <span className="text-brand-secondary/40 italic font-light">Erfolg.</span></h2>
          <p className="text-lg text-brand-primary/60 font-medium">
            Wir haben die Tools, die Sie wirklich brauchen. Keine Spielereien, sondern echte Unterstützung für den harten Baustellenalltag.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:grid-rows-2">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className={`${f.size.replace('col-span-8', 'col-span-6').replace('col-span-4', 'col-span-3')} ${f.color} p-10 rounded-[2rem] flex flex-col justify-between border border-brand-stone/50 shadow-sm`}
            >
              <div>
                <div className="mb-8 opacity-80">{f.icon}</div>
                <h3 className="mb-4 text-2xl font-black leading-tight">{f.title}</h3>
                <p className="opacity-70 font-medium leading-relaxed">{f.desc}</p>
              </div>
              <div className="mt-10 flex justify-end">
                <div className="w-12 h-12 rounded-full border border-current flex items-center justify-center opacity-20">
                  <ChevronRight className="w-6 h-6" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Steps = () => {
  const steps = [
    {
      icon: <PhoneCall className="w-6 h-6" />,
      title: "Strategie-Check",
      desc: "Wir prüfen Ihre Meisterqualifikation und erstellen Ihren individuellen Fahrplan."
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Business-Setup",
      desc: "GmbH-Gründung, Handelsregister und Steuernummer – wir machen das."
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Kapital & Werkzeug",
      desc: "Sicherung der Finanzierung für Firmenwagen, Messgeräte und Erstausstattung."
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Markteintritt",
      desc: "Ihre erste digitale Präsenz und automatisierte Kundengewinnung stehen."
    }
  ];

  return (
    <section id="gründung" className="py-20 md:py-32 bg-white">
      <div className="content-wrapper">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-brand-emphasis/20 rounded-full blur-3xl" />
            <img 
              src="https://picsum.photos/seed/elektro-steps/800/1000" 
              alt="Elektromeister Beratung" 
              className="rounded-[3rem] shadow-2xl relative z-10 border-[1px] border-brand-stone"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-12 right-12 bg-brand-primary p-10 rounded-[2.5rem] shadow-2xl max-w-xs z-20 text-brand-stone">
              <p className="text-4xl font-black mb-2">14 Tage</p>
              <p className="font-bold text-xs uppercase tracking-[0.2em] opacity-60">Durchschnittliche Zeit</p>
              <p className="text-sm mt-3 font-medium">bis zur vollständigen Betriebsbereitschaft Ihres neuen Elektrobetriebs.</p>
            </div>
          </div>
          
          <div className="lg:pl-12">
            <h2 className="mb-12 text-brand-primary leading-tight">In Rekordzeit zum <br /> <span className="text-brand-secondary/40 italic font-light">eigenen Betrieb.</span></h2>
            <div className="space-y-10">
              {steps.map((s, i) => (
                <div key={i} className="flex gap-8 group">
                  <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-brand-paper text-brand-primary border border-brand-stone flex items-center justify-center font-black text-xl group-hover:bg-brand-primary group-hover:text-brand-stone transition-colors duration-300">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="text-xl font-black mb-2 text-brand-primary">{s.title}</h3>
                    <p className="text-brand-primary/60 font-medium leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="btn bg-brand-primary text-brand-stone mt-16 px-10 py-5 rounded-full font-bold shadow-xl shadow-brand-primary/20">
              Jetzt Fahrplan erstellen
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      name: "Thomas K.",
      role: "Elektro-Meisterbetrieb K.",
      quote: "Die Material-Vorfinanzierung war der Gamechanger. So konnte ich meinen ersten großen Industrieauftrag ohne Bauchschmerzen annehmen.",
      img: "https://picsum.photos/seed/thomas/100/100"
    },
    {
      name: "Michael S.",
      role: "S. Elektrotechnik",
      quote: "Endlich eine digitale Lösung, die das Handwerk versteht. Die DATEV-Anbindung spart mir jede Woche Stunden an Büroarbeit.",
      img: "https://picsum.photos/seed/michael/100/100"
    },
    {
      name: "Christian B.",
      role: "B. Smart Home Solutions",
      quote: "Vom Gesellen zum Chef in Rekordzeit. MeisterStart hat mir den Rücken freigehalten, damit ich mich auf die Technik konzentrieren konnte.",
      img: "https://picsum.photos/seed/christian/100/100"
    }
  ];

  return (
    <section id="erfolge" className="py-20 md:py-32 bg-brand-primary text-brand-stone overflow-hidden">
      <div className="content-wrapper">
        <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-20">
          <div className="max-w-2xl">
            <h2 className="text-brand-stone mb-8 leading-tight">Von Meistern <br /> <span className="text-brand-secondary italic font-light">für Meister.</span></h2>
            <p className="text-xl opacity-70 font-medium">
              Über 500 Elektromeister vertrauen bereits auf unsere Expertise. 
              Hier sind einige ihrer Geschichten.
            </p>
          </div>
          <div className="flex items-center gap-6 bg-white/5 p-6 rounded-[2rem] backdrop-blur-md border border-white/10">
            <div className="flex text-brand-emphasis">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-6 h-6 fill-current" />)}
            </div>
            <div className="border-l border-white/20 pl-6">
              <span className="text-2xl font-black block">4.9/5</span>
              <span className="opacity-50 text-xs uppercase tracking-widest font-bold">Trustpilot</span>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 border border-white/10 p-10 rounded-[2.5rem] hover:bg-white/10 transition-all duration-500 group"
            >
              <div className="flex items-center gap-5 mb-8">
                <img src={r.img} alt={r.name} className="w-14 h-14 rounded-2xl border-2 border-brand-stone/30 object-cover" referrerPolicy="no-referrer" />
                <div>
                  <p className="font-black text-lg">{r.name}</p>
                  <p className="text-xs opacity-50 uppercase tracking-[0.15em] font-bold">{r.role}</p>
                </div>
              </div>
              <p className="text-xl font-medium leading-relaxed italic opacity-90 group-hover:opacity-100 transition-opacity">&#34;{r.quote}&#34;</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-50 pt-20 pb-10 border-t border-gray-200">
      <div className="content-wrapper">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 mb-20">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-brand-primary p-1 rounded-lg">
                <Zap className="text-brand-emphasis w-5 h-5 fill-brand-emphasis" />
              </div>
              <span className="text-xl font-bold tracking-tighter">MeisterStart</span>
            </div>
            <p className="text-gray-500 max-w-xs mb-8">
              Wir machen den Weg in die Selbstständigkeit für Elektromeister so einfach wie nie zuvor.
            </p>
            <div className="flex gap-4">
              {['facebook', 'twitter', 'linkedin', 'instagram'].map(s => (
                <div key={s} className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center hover:bg-brand-primary hover:text-white transition-colors cursor-pointer">
                  <Star className="w-4 h-4" /> {/* Placeholder for social icons */}
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-gray-400">Services</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#" className="hover:text-brand-secondary">Gründung</a></li>
              <li><a href="#" className="hover:text-brand-secondary">Finanzierung</a></li>
              <li><a href="#" className="hover:text-brand-secondary">Marketing</a></li>
              <li><a href="#" className="hover:text-brand-secondary">Versicherung</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-gray-400">Unternehmen</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#" className="hover:text-brand-secondary">Über uns</a></li>
              <li><a href="#" className="hover:text-brand-secondary">Karriere</a></li>
              <li><a href="#" className="hover:text-brand-secondary">Presse</a></li>
              <li><a href="#" className="hover:text-brand-secondary">Kontakt</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-gray-400">Rechtliches</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#" className="hover:text-brand-secondary">Impressum</a></li>
              <li><a href="#" className="hover:text-brand-secondary">Datenschutz</a></li>
              <li><a href="#" className="hover:text-brand-secondary">AGB</a></li>
              <li><a href="#" className="hover:text-brand-secondary">Cookies</a></li>
            </ul>
          </div>
        </div>
        
        <hr className="border-gray-200 mb-10" />
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-400">
          <p>© 2026 MeisterStart GmbH. Alle Rechte vorbehalten.</p>
          <div className="flex gap-8">
            <span>Made with ❤️ in Germany</span>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" />
              <span>Sichere Datenübertragung</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

const Benefits = () => {
  const benefits = [
    {
      title: "Maximale Zeitersparnis",
      desc: "Wir übernehmen 90% der administrativen Aufgaben. Sie konzentrieren sich auf Ihre ersten Aufträge.",
      icon: <Clock className="w-6 h-6" />
    },
    {
      title: "Finanzielle Freiheit",
      desc: "Durch unsere Vorfinanzierungslösungen müssen Sie nie wieder Aufträge wegen fehlendem Kapital ablehnen.",
      icon: <TrendingUp className="w-6 h-6" />
    },
    {
      title: "Rechtliche Sicherheit",
      desc: "VOB, DSGVO, GoBD – wir sorgen dafür, dass Ihr Betrieb alle gesetzlichen Anforderungen erfüllt.",
      icon: <ShieldCheck className="w-6 h-6" />
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="content-wrapper">
        <div className="grid lg:grid-cols-3 gap-12">
          {benefits.map((b, i) => (
            <div key={i} className="flex flex-col gap-6 p-8 rounded-3xl bg-brand-paper border border-brand-stone/30">
              <div className="w-12 h-12 rounded-2xl bg-brand-primary text-brand-stone flex items-center justify-center">
                {b.icon}
              </div>
              <h3 className="text-xl font-black text-brand-primary">{b.title}</h3>
              <p className="text-brand-primary/60 font-medium leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Comparison = () => {
  return (
    <section className="py-20 md:py-32 bg-brand-paper">
      <div className="content-wrapper">
        <h2 className="text-center mb-16 text-brand-primary">Der direkte <span className="text-brand-secondary/40 italic font-light">Vergleich.</span></h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Without Us */}
          <div className="bg-white p-10 rounded-[2.5rem] border border-red-100 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-red-50 px-6 py-2 rounded-bl-2xl text-red-500 text-xs font-black uppercase tracking-widest">
              Ohne MeisterStart
            </div>
            <h3 className="text-2xl font-black mb-8 text-brand-primary">Der mühsame Weg</h3>
            <ul className="space-y-6">
              {[
                "Monatelange Behördengänge & Papierkrieg",
                "Schwierige Kreditverhandlungen ohne Plan",
                "Unsicherheit bei Haftung und Versicherungen",
                "Fehlende digitale Prozesse (Zettelwirtschaft)",
                "Einsamkeit bei wichtigen Entscheidungen"
              ].map((item, i) => (
                <li key={i} className="flex gap-4 items-start text-brand-primary/60 font-medium">
                  <X className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* With Us */}
          <div className="bg-brand-primary p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden text-brand-stone">
            <div className="absolute top-0 right-0 bg-brand-emphasis px-6 py-2 rounded-bl-2xl text-brand-primary text-xs font-black uppercase tracking-widest">
              Mit MeisterStart
            </div>
            <h3 className="text-2xl font-black mb-8">Der Express-Weg</h3>
            <ul className="space-y-6">
              {[
                "Betriebsbereit in nur 14 Tagen",
                "Gesicherte Finanzierung ab Tag 1",
                "Vollständige Rechtssicherheit (VOB/TÜV)",
                "100% digitale Projekt- & Buchhaltung",
                "Persönlicher Coach an Ihrer Seite"
              ].map((item, i) => (
                <li key={i} className="flex gap-4 items-start font-medium">
                  <CheckCircle2 className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

const WhyUs = () => {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="content-wrapper grid lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="mb-8 text-brand-primary leading-tight">Warum <span className="text-brand-secondary/40 italic font-light">MeisterStart?</span></h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-black text-brand-primary mb-3">Wir verstehen das Handwerk</h3>
              <p className="text-brand-primary/60 font-medium leading-relaxed">
                Wir sind keine reinen IT-Berater. Unser Team besteht aus Branchenexperten, die wissen, was ein Elektromeister auf der Baustelle und im Büro wirklich braucht.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-black text-brand-primary mb-3">Skalierbarkeit von Anfang an</h3>
              <p className="text-brand-primary/60 font-medium leading-relaxed">
                Wir bauen Ihren Betrieb so auf, dass er wachsen kann. Von der ersten Hilfskraft bis zum Team aus 20 Monteuren – unsere Prozesse wachsen mit Ihnen.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-black text-brand-primary mb-3">Fokus auf Profitabilität</h3>
              <p className="text-brand-primary/60 font-medium leading-relaxed">
                Umsatz ist nicht gleich Gewinn. Wir helfen Ihnen bei der Kalkulation Ihrer Stundensätze und Materialaufschläge, damit sich Ihre harte Arbeit auch lohnt.
              </p>
            </div>
          </div>
        </motion.div>
        <div className="relative">
          <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl border-[1px] border-brand-stone">
            <img 
              src="https://picsum.photos/seed/why-us-elektro/800/800" 
              alt="Team Erfolg" 
              className="object-cover w-full h-full"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -top-6 -right-6 bg-brand-emphasis p-6 rounded-3xl shadow-xl border border-white/50">
            <p className="text-sm font-black text-brand-primary uppercase tracking-widest">Partner-Netzwerk</p>
            <p className="text-2xl font-black text-brand-primary">250+ Experten</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const Integrations = () => {
  return (
    <section className="py-20 md:py-32 bg-white overflow-hidden">
      <div className="content-wrapper grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-brand-primary mb-8 leading-tight">Nahtlos <br /> <span className="text-brand-secondary/40 italic font-light">verbunden.</span></h2>
          <p className="text-lg text-brand-primary/60 font-medium mb-10">
            Verbinden Sie Ihr Geschäftskonto direkt mit Ihrer Handwerkersoftware (z.B. Streit V.1, pds oder KWP) und DATEV.
          </p>
          <div className="flex flex-wrap gap-4 opacity-50 grayscale">
            <div className="bg-gray-100 px-4 py-2 rounded-lg font-bold text-xs uppercase tracking-widest">DATEV</div>
            <div className="bg-gray-100 px-4 py-2 rounded-lg font-bold text-xs uppercase tracking-widest">Lexoffice</div>
            <div className="bg-gray-100 px-4 py-2 rounded-lg font-bold text-xs uppercase tracking-widest">SevDesk</div>
          </div>
        </div>
        <div className="relative flex justify-center">
           <div className="w-full max-w-md aspect-square bg-brand-stone/20 rounded-full flex items-center justify-center relative">
              <div className="absolute inset-0 border-2 border-dashed border-brand-stone/50 rounded-full animate-[spin_20s_linear_infinite]" />
              <div className="bg-brand-primary p-6 rounded-3xl shadow-2xl z-10">
                <Zap className="text-brand-stone w-12 h-12 fill-brand-stone" />
              </div>
              {/* Floating Icons */}
              {[1, 2, 3, 4].map(i => (
                <div key={i} className={`absolute bg-white p-4 rounded-2xl shadow-lg border border-brand-stone/20 animate-bounce`} style={{ 
                  top: i === 1 ? '10%' : i === 2 ? '80%' : '45%',
                  left: i === 3 ? '5%' : i === 4 ? '85%' : 'auto',
                  animationDelay: `${i * 0.5}s`
                }}>
                  <FileText className="w-6 h-6 text-brand-primary" />
                </div>
              ))}
           </div>
        </div>
      </div>
    </section>
  );
};

const Trust = () => {
  return (
    <section className="py-20 bg-brand-primary text-brand-stone">
      <div className="content-wrapper flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="max-w-xl text-center md:text-left">
          <h2 className="text-brand-stone text-3xl mb-4">Ihr Unternehmen verdient erstklassigen Schutz.</h2>
          <p className="opacity-60 font-medium">Reguliertes Finanzinstitut mit Sitz in Deutschland. TÜV-Süd zertifizierte Datensicherheit.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-12 opacity-80">
          <div className="flex flex-col items-center gap-3">
             <ShieldCheck className="w-10 h-10" />
             <span className="text-[10px] font-black uppercase tracking-widest">BaFin Reguliert</span>
          </div>
          <div className="flex flex-col items-center gap-3">
             <CheckCircle2 className="w-10 h-10" />
             <span className="text-[10px] font-black uppercase tracking-widest">TÜV Zertifiziert</span>
          </div>
          <div className="flex flex-col items-center gap-3">
             <Users className="w-10 h-10" />
             <span className="text-[10px] font-black uppercase tracking-widest">DATEV Partner</span>
          </div>
        </div>
      </div>
    </section>
  );
};

const Home = () => (
  <main>
    <Hero />
    <Trust />
    <Benefits />
    <Comparison />
    <BentoGrid />
    <Steps />
    <WhyUs />
    <Integrations />
    <Testimonials />
    <LetsWorkTogether />
  </main>
);

const TypedThemeProvider = ThemeProvider as any;

export default function App() {
  return (
    <TypedThemeProvider attribute="class" defaultTheme="light">
      <Router>
        <div className="min-h-screen bg-white">
          <FloatingHeader />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/wie-wir-arbeiten" element={<HowWeWork />} />
            <Route path="/unser-angebot" element={<OurOffer />} />
            <Route path="/unternehmen" element={<Company />} />
            <Route path="/demo-header" element={<DemoHeader />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </TypedThemeProvider>
  );
}
