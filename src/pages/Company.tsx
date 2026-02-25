import React from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  Target, 
  Heart, 
  ShieldCheck, 
  Award,
  ArrowRight
} from 'lucide-react';

const Company = () => {
  const values = [
    {
      title: "Handwerks-Ehre",
      desc: "Wir kommen selbst aus der Branche und wissen, was Qualität bedeutet. Wir respektieren die Tradition und führen sie in die digitale Zukunft.",
      icon: <Award className="w-8 h-8" />
    },
    {
      title: "Innovation",
      desc: "Wir nutzen modernste Technologie, um das Handwerk effizienter zu machen. Stillstand ist für uns keine Option.",
      icon: <Target className="w-8 h-8" />
    },
    {
      title: "Partnerschaft",
      desc: "Wir arbeiten auf Augenhöhe. Ihr Erfolg ist unser Erfolg. Wir sind erst zufrieden, wenn Ihr Betrieb floriert.",
      icon: <Heart className="w-8 h-8" />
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
              Über <br />
              <span className="text-brand-secondary/40 italic font-light">MeisterStart.</span>
            </h1>
            <p className="text-xl text-brand-primary/70 font-medium leading-relaxed">
              Wir haben es uns zur Aufgabe gemacht, die nächste Generation von Elektromeistern 
              in die erfolgreiche Selbstständigkeit zu führen. Wir glauben an das Handwerk 
              und an die Kraft der Digitalisierung.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 md:py-32">
        <div className="content-wrapper grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <img 
              src="https://picsum.photos/seed/team/800/1000" 
              alt="Unser Team" 
              className="rounded-[3rem] shadow-2xl border border-brand-stone"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-10 -right-10 bg-brand-primary p-10 rounded-[2.5rem] shadow-2xl max-w-xs text-brand-stone">
              <p className="text-4xl font-black mb-2">500+</p>
              <p className="font-bold text-xs uppercase tracking-[0.2em] opacity-60">Begleitete Gründungen</p>
            </div>
          </div>
          <div>
            <h2 className="text-brand-primary mb-8 leading-tight">Unsere Mission: <br /> <span className="text-brand-secondary/40 italic font-light">Das Handwerk stärken.</span></h2>
            <p className="text-lg text-brand-primary/60 font-medium leading-relaxed mb-8">
              In einer Zeit des Fachkräftemangels und der zunehmenden Bürokratie brauchen 
              Handwerksmeister einen starken Partner. Wir nehmen Ihnen die Last der 
              Verwaltung ab, damit Sie das tun können, was Sie am besten können: 
              Exzellente Arbeit leisten.
            </p>
            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="bg-brand-paper p-3 rounded-xl">
                  <ShieldCheck className="text-brand-primary w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-black text-brand-primary">Sicherheit & Vertrauen</h4>
                  <p className="text-brand-primary/60 text-sm">Wir sind ein deutsches Unternehmen mit Sitz in Berlin und unterliegen strengsten Sicherheitsstandards.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="bg-brand-paper p-3 rounded-xl">
                  <Users className="text-brand-primary w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-black text-brand-primary">Starkes Netzwerk</h4>
                  <p className="text-brand-primary/60 text-sm">Profitieren Sie von unseren Kontakten zu Banken, Versicherungen und Software-Herstellern.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-brand-paper">
        <div className="content-wrapper">
          <h2 className="text-center mb-16 text-brand-primary">Unsere <span className="text-brand-secondary/40 italic font-light">Werte.</span></h2>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-10 rounded-[2.5rem] border border-brand-stone/30 shadow-sm text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-brand-paper flex items-center justify-center text-brand-primary mx-auto mb-8">
                  {value.icon}
                </div>
                <h3 className="text-2xl font-black mb-4 text-brand-primary">{value.title}</h3>
                <p className="text-brand-primary/60 font-medium leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Us Section */}
      <section className="py-20 md:py-32">
        <div className="content-wrapper text-center">
          <h2 className="text-brand-primary mb-8">Werden Sie Teil der <span className="text-brand-secondary/40 italic font-light">Erfolgsgeschichte.</span></h2>
          <p className="text-xl text-brand-primary/60 max-w-2xl mx-auto mb-12 font-medium">
            Wir wachsen stetig und suchen immer nach motivierten Elektromeistern, 
            die den Schritt in die Selbstständigkeit wagen wollen.
          </p>
          <button className="btn bg-brand-primary text-brand-stone px-12 py-6 rounded-full font-black text-xl hover:scale-105 transition-transform flex items-center gap-3 mx-auto">
            Jetzt Kontakt aufnehmen
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default Company;
