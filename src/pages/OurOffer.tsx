import React from 'react';
import { motion } from 'motion/react';
import { 
  Globe, 
  Code, 
  Briefcase, 
  CheckCircle2, 
  BarChart3, 
  Users, 
  FileText,
  Zap
} from 'lucide-react';

const OurOffer = () => {
  const offers = [
    {
      id: "sichtbarkeit",
      title: "Sichtbarkeit & Marketing",
      desc: "Wir sorgen dafür, dass Sie in Ihrer Region als Top-Elektrobetrieb wahrgenommen werden.",
      features: [
        "Hochmoderne, SEO-optimierte Website",
        "Gezielte Google-Ads für Elektro-Notdienst & Projekte",
        "Professioneller Auftritt in sozialen Medien",
        "Lokale Suchmaschinen-Optimierung (Google Maps)"
      ],
      icon: <Globe className="w-10 h-10" />,
      img: "https://picsum.photos/seed/marketing/800/600"
    },
    {
      id: "software",
      title: "Software & Digitalisierung",
      desc: "Wir implementieren die Werkzeuge, die Ihren Betrieb effizient und skalierbar machen.",
      features: [
        "Einrichtung führender Handwerkersoftware",
        "Automatisierte Angebots- & Rechnungserstellung",
        "Digitale Zeiterfassung & Projektplanung",
        "Direkte DATEV-Schnittstelle für die Buchhaltung"
      ],
      icon: <Code className="w-10 h-10" />,
      img: "https://picsum.photos/seed/software/800/600"
    },
    {
      id: "buero",
      title: "Büro-Service & Admin",
      desc: "Wir halten Ihnen den Rücken frei, damit Sie sich auf das Handwerk konzentrieren können.",
      features: [
        "Unterstützung bei der Buchhaltungsvorbereitung",
        "Material-Vorfinanzierung für Großprojekte",
        "Hilfe bei Versicherungen & Berufsgenossenschaft",
        "Persönlicher Ansprechpartner für alle Admin-Fragen"
      ],
      icon: <Briefcase className="w-10 h-10" />,
      img: "https://picsum.photos/seed/office/800/600"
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
              Unser <br />
              <span className="text-brand-secondary/40 italic font-light">Angebot für Sie.</span>
            </h1>
            <p className="text-xl text-brand-primary/70 font-medium leading-relaxed">
              Alles, was Sie für einen erfolgreichen Elektrobetrieb brauchen – aus einer Hand. 
              Wir kombinieren modernste Technologie mit tiefem Handwerksverständnis.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Offer Sections */}
      <div className="space-y-20 md:space-y-40 py-20 md:py-40">
        {offers.map((offer, i) => (
          <section key={offer.id} id={offer.id} className="content-wrapper">
            <div className={`grid lg:grid-cols-2 gap-20 items-center ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              <motion.div 
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={i % 2 === 1 ? 'lg:order-2' : ''}
              >
                <div className="w-20 h-20 rounded-3xl bg-brand-paper flex items-center justify-center text-brand-primary mb-8 shadow-sm">
                  {offer.icon}
                </div>
                <h2 className="text-brand-primary mb-6">{offer.title}</h2>
                <p className="text-xl text-brand-primary/60 mb-10 font-medium leading-relaxed">
                  {offer.desc}
                </p>
                <div className="grid sm:grid-cols-2 gap-6">
                  {offer.features.map((feature, idx) => (
                    <div key={idx} className="flex gap-3 items-start">
                      <CheckCircle2 className="text-brand-accent w-5 h-5 shrink-0 mt-1" />
                      <span className="font-bold text-brand-primary/80">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className={`relative ${i % 2 === 1 ? 'lg:order-1' : ''}`}
              >
                <div className="aspect-[4/3] rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-white">
                  <img 
                    src={offer.img} 
                    alt={offer.title} 
                    className="object-cover w-full h-full"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-brand-primary p-8 rounded-3xl shadow-xl border border-white/10 text-brand-stone">
                  <Zap className="w-8 h-8 mb-2 fill-brand-stone" />
                  <p className="font-black">Ready to scale</p>
                </div>
              </motion.div>
            </div>
          </section>
        ))}
      </div>

      {/* Summary Stats */}
      <section className="py-20 bg-brand-primary text-brand-stone">
        <div className="content-wrapper">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div>
              <p className="text-5xl font-black mb-2">100%</p>
              <p className="text-brand-secondary uppercase tracking-widest font-bold text-sm">Digitaler Workflow</p>
            </div>
            <div>
              <p className="text-5xl font-black mb-2">24/7</p>
              <p className="text-brand-secondary uppercase tracking-widest font-bold text-sm">Support & Coaching</p>
            </div>
            <div>
              <p className="text-5xl font-black mb-2">Top</p>
              <p className="text-brand-secondary uppercase tracking-widest font-bold text-sm">Markt-Positionierung</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurOffer;
