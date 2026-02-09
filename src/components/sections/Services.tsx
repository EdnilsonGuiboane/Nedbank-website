import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  CreditCard, Wallet, PiggyBank, Building2,
  Calculator, Globe, ArrowUpRight
} from 'lucide-react';

const services = [
  {
    icon: Wallet,
    title: 'Contas',
    description: 'Conta Básica ou Simplificada com acesso fácil a serviços bancários, sem depósito inicial.',
    href: '/particulares',
  },
  {
    icon: PiggyBank,
    title: 'Poupanças',
    description: 'Soluções de poupança flexíveis para alcançar os seus objectivos financeiros.',
    href: '/particulares',
  },
  {
    icon: CreditCard,
    title: 'Cartões',
    description: 'Cartões de débito e crédito com benefícios exclusivos e segurança garantida.',
    href: '/particulares',
  },
  {
    icon: Building2,
    title: 'Crédito & Leasing',
    description: 'Crédito pessoal, habitação e leasing automóvel com condições competitivas.',
    href: '/leasing',
  },
  {
    icon: Calculator,
    title: 'Simuladores',
    description: 'Calcule as condições do seu crédito de forma rápida e transparente.',
    href: '/particulares',
  },
  {
    icon: Globe,
    title: 'Internacional',
    description: 'Operações internacionais, câmbio e transferências para todo o mundo.',
    href: '/cambios',
  },
];

export function Services() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section ref={containerRef} className="py-24 lg:py-32 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="section-padding">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Soluções Nedbank
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 tracking-tight">
              Serviços bancários completos
              <span className="text-primary"> para si</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Descubra uma gama completa de produtos e serviços financeiros
              concebidos para particulares e empresas em Moçambique.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link
                  to={service.href}
                  className="group relative block p-8 bg-card rounded-2xl border border-border hover:border-primary/30 transition-all duration-500 glass-card-hover"
                >
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3 flex items-center gap-2">
                    {service.title}
                    <ArrowUpRight className="w-5 h-5 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
