import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, User, Building } from 'lucide-react';
import { Button } from '@/components/ui/button';

const segments = [
  {
    id: 'particulares',
    icon: User,
    title: 'Particulares',
    subtitle: 'Soluções pessoais',
    description: 'Contas, poupanças, cartões, crédito pessoal e habitação. Tudo o que precisa para gerir as suas finanças pessoais com facilidade.',
    features: ['Conta Básica', 'Crédito Pessoal', 'Crédito Habitação', 'Leasing Mobiliário', 'Cartões Visa'],
    cta: 'Explorar Particulares',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&h=400&fit=crop',
  },
  {
    id: 'empresas',
    icon: Building,
    title: 'Empresas',
    subtitle: 'Soluções corporativas',
    description: 'Contas empresariais, investimentos, gestão de tesouraria, crédito empresarial e serviços internacionais para o crescimento do seu negócio.',
    features: ['Contas Empresariais', 'Investimentos', 'Gestão Tesouraria', 'Crédito Empresarial', 'Internacional'],
    cta: 'Explorar Empresas',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop',
  },
];

export function Segments() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section ref={containerRef} className="py-24 lg:py-32 bg-muted/50 relative overflow-hidden">
      <div className="section-padding">
        <div className="container-wide">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center mb-20"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Para si e para o seu negócio
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 tracking-tight">
              Escolha a solução certa
              <span className="text-primary"> para si</span>
            </h2>
          </motion.div>

          {/* Segments */}
          <div className="space-y-16 lg:space-y-24">
            {segments.map((segment, index) => (
              <motion.div
                key={segment.id}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: index * 0.2 }}
                className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Content */}
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="inline-flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
                      <segment.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{segment.subtitle}</p>
                      <h3 className="text-2xl font-bold text-foreground">{segment.title}</h3>
                    </div>
                  </div>

                  <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                    {segment.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {segment.features.map((feature) => (
                      <span
                        key={feature}
                        className="px-4 py-2 rounded-full bg-background border border-border text-sm font-medium text-foreground"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  <Button variant="institutional" size="lg" className="group">
                    {segment.cta}
                    <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                </div>

                {/* Image */}
                <motion.div
                  className={`relative ${index % 2 === 1 ? 'lg:order-1' : ''}`}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                    <img
                      src={segment.image}
                      alt={segment.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
                  </div>
                  
                  {/* Decorative element */}
                  <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-2xl bg-primary/10 -z-10" />
                  <div className="absolute -top-4 -left-4 w-24 h-24 rounded-2xl bg-primary/5 -z-10" />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
