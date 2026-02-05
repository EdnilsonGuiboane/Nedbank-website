import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Quote, Award, Users, Building2, Globe } from 'lucide-react';

const stats = [
  { icon: Users, value: '50+', label: 'Anos de Experiência' },
  { icon: Building2, value: '30+', label: 'Balcões em Moçambique' },
  { icon: Globe, value: '6', label: 'Países em África' },
  { icon: Award, value: 'AAA', label: 'Rating de Confiança' },
];

export function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section ref={containerRef} className="py-24 lg:py-32 bg-gradient-dark text-primary-foreground relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="section-padding relative">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary-foreground text-sm font-medium mb-6">
                Nedbank Moçambique
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 tracking-tight">
                O Nosso Propósito
              </h2>

              <div className="relative pl-8 mb-8">
                <Quote className="absolute left-0 top-0 w-6 h-6 text-primary opacity-60" />
                <p className="text-xl lg:text-2xl text-primary-foreground/90 italic leading-relaxed">
                  Usar o nosso expertise financeiro para o bem dos indivíduos, das famílias, dos negócios e da sociedade.
                </p>
              </div>

              <div className="border-l-4 border-primary pl-6 mb-8">
                <p className="text-lg text-primary-foreground/80 mb-4">
                  Joel Narciso Gonçalves Rodrigues
                </p>
                <p className="text-primary-foreground/60">
                  Presidente da Comissão Executiva
                </p>
              </div>

              <p className="text-primary-foreground/70 leading-relaxed mb-8">
                O Nedbank Moçambique faz parte do Nedbank Group, um dos maiores grupos financeiros de África. 
                Com uma presença consolidada em Moçambique, oferecemos soluções bancárias de classe mundial 
                adaptadas às necessidades locais.
              </p>

              <a
                href="#"
                className="inline-flex items-center gap-2 text-primary-foreground font-medium hover:gap-3 transition-all"
              >
                Conhecer a nossa história
                <span className="text-xl">→</span>
              </a>
            </motion.div>

            {/* Stats Grid */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="grid grid-cols-2 gap-6"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4">
                    <stat.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <p className="text-4xl font-bold text-primary-foreground mb-2">{stat.value}</p>
                  <p className="text-primary-foreground/60 text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
