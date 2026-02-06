import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, User, Building2, Smartphone, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BankingCard } from '@/components/hero/BankingCard';
import { HeroStats } from '@/components/hero/HeroStats';
import { HeroBackground } from '@/components/hero/HeroBackground';

const bankingServices = [
  {
    title: 'Particulares',
    description: 'Contas, cartões, crédito e investimentos para o seu dia-a-dia.',
    icon: User,
    href: '/particulares',
    variant: 'default' as const,
  },
  {
    title: 'Empresas',
    description: 'Soluções financeiras para fazer crescer o seu negócio.',
    icon: Building2,
    href: '/empresas',
    variant: 'primary' as const,
  },
  {
    title: 'Digital Banking',
    description: 'Gerencie as suas finanças a qualquer hora, em qualquer lugar.',
    icon: Smartphone,
    href: '/digital',
    variant: 'default' as const,
  },
  {
    title: 'Câmbios',
    description: 'Taxas competitivas para todas as suas operações cambiais.',
    icon: TrendingUp,
    href: '/cambios',
    variant: 'default' as const,
  },
];

export function Hero() {
  return (
    <>
      <section className="relative min-h-[90vh] lg:min-h-screen bg-background overflow-hidden">
        <HeroBackground />

        <div className="relative z-10 container-wide section-padding">
          <div className="min-h-[90vh] lg:min-h-screen flex flex-col justify-center py-20 lg:py-0">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Left */}
              <div className="space-y-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium tracking-wider uppercase bg-primary/5 text-primary border border-primary/10">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                    Nedbank Moçambique
                  </span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-[1.1] tracking-tight">
                    Banca que
                    <span className="block text-primary">simplifica</span>
                  </h1>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-lg text-muted-foreground max-w-md leading-relaxed"
                >
                  Produtos e serviços bancários desenhados para particulares e
                  empresas em Moçambique. Menos burocracia, mais possibilidades.
                </motion.p>

                <HeroStats />
              </div>

              {/* Right: Banking cards */}
              <div className="grid grid-cols-2 gap-4">
                {bankingServices.map((service, index) => (
                  <BankingCard
                    key={service.title}
                    {...service}
                    delay={0.2 + index * 0.1}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Action Bar */}
      <section className="relative bg-background border-y border-border/50">
        <div className="container-wide section-padding py-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-between gap-4"
          >
            <p className="text-muted-foreground text-sm sm:text-base text-center sm:text-left">
              Comece hoje a construir o seu futuro financeiro connosco
            </p>
            <div className="flex items-center gap-3">
              <Link to="/contactos">
                <Button variant="default" size="lg" className="group bg-primary hover:bg-primary-dark">
                  Abrir Conta
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link to="/contactos">
                <Button variant="outline" size="lg" className="border-primary/20 text-foreground hover:bg-primary/5">
                  Fale Connosco
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
