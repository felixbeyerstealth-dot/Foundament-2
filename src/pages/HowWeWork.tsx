import React from 'react';
import { motion } from 'motion/react';
import { 
  Search, 
  Settings, 
  Rocket, 
  ShieldCheck, 
  Zap, 
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

const HowWeWork = () => {
  const steps = [
    {
      title: "Analyse & Strategie",
      desc: "Wir schauen uns Ihren aktuellen Stand an – egal ob Sie noch angestellt sind oder bereits gegründet haben. Wir erstellen einen maßgeschneiderten Fahrplan für Ihren Elektrobetrieb.",
      icon: <Search className="w-8 h-8" />,
    },
    {
      title: "Digitales Fundament",
      desc: "Wir richten Ihre Handwerkersoftware ein, automatisieren die Buchhaltung und sorgen dafür, dass Sie von Anfang an papierlos arbeiten.",
      icon: <Settings className="w-8 h-8" />,
    },
    {
      title: "Markt-Dominanz",
      desc: "Wir schalten Ihre Website live und starten die gezielte Kundengewinnung in Ihrer Region. Sie erhalten qualifizierte Anfragen, die zu Ihrem Gewerk passen.",
      icon: <Rocket className="w-8 h-8" />,
    },
    {
      title: "Laufende Optimierung",
      desc: "Wir bleiben an Ihrer Seite. Wir optimieren Ihre Prozesse, helfen bei der Skalierung und sichern Ihre Liquidität durch Material-Vorfinanzierung.",
      icon: <Zap className="w-8 h-8" />,
    }
  ];

  return (
    <div className="pt-32 pb-20">
      {/* Hero Section */}
      <section className="bg-brand-paper py-20">
        <div className="content-wrapper">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-brand-primary mb-8">
              Wie wir <br />
              <span className="text-brand-secondary/40 italic font-light">zusammenarbeiten.</span>
            </h1>
            <p className="text-xl text-brand-primary/70 font-medium leading-relaxed">
              Wir sind kein klassischer Berater. Wir sind Ihr Partner, der mit anpackt. 
              Unser Ziel ist es, Sie so schnell wie möglich profitabel zu machen, 
              während wir Ihnen den Rücken im Büro freihalten.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20 md:py-32">
        <div className="content-wrapper">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-10 rounded-[2.5rem] border border-brand-stone/30 shadow-sm hover:shadow-xl transition-all group"
              >
                <div className="w-16 h-16 rounded-2xl bg-brand-paper flex items-center justify-center text-brand-primary mb-8 group-hover:bg-brand-primary group-hover:text-brand-stone transition-colors">
                  {step.icon}
                </div>
                <h3 className="text-2xl font-black mb-4 text-brand-primary">{step.title}</h3>
                <p className="text-brand-primary/60 font-medium leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 bg-brand-primary text-brand-stone">
        <div className="content-wrapper">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-brand-stone mb-8">Unsere <span className="text-brand-secondary italic font-light">Philosophie.</span></h2>
              <div className="space-y-6">
                {[
                  "Digital-First: Keine Zettelwirtschaft mehr.",
                  "Transparenz: Klare Kosten, klare Ergebnisse.",
                  "Partnerschaft: Wir gewinnen nur, wenn Sie gewinnen.",
                  "Fokus: Wir machen nur das, was Ihren Betrieb voranbringt."
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 items-center">
                    <CheckCircle2 className="text-brand-accent w-6 h-6 shrink-0" />
                    <span className="text-lg font-medium opacity-90">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://picsum.photos/seed/philosophy/800/600" 
                alt="Zusammenarbeit" 
                className="rounded-[3rem] shadow-2xl border border-white/10"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -left-6 bg-brand-emphasis p-8 rounded-3xl shadow-xl border border-white/20">
                <p className="text-brand-primary font-black text-2xl">100% Fokus</p>
                <p className="text-brand-primary/60 text-sm font-bold uppercase tracking-widest">Auf Ihren Erfolg</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-brand-paper">
        <div className="content-wrapper text-center">
          <h2 className="text-brand-primary mb-8">Bereit für den <span className="text-brand-secondary/40 italic font-light">nächsten Schritt?</span></h2>
          <p className="text-xl text-brand-primary/60 max-w-2xl mx-auto mb-12 font-medium">
            Lassen Sie uns in einem kurzen Gespräch klären, ob wir der richtige Partner für Ihren Weg in die Selbstständigkeit sind.
          </p>
          <button className="btn bg-brand-primary text-brand-stone px-12 py-6 rounded-full font-black text-xl hover:scale-105 transition-transform flex items-center gap-3 mx-auto">
            Jetzt Strategie-Check buchen
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default HowWeWork;
