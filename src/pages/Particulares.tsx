import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Wallet, PiggyBank, CreditCard, Home, Car, Calculator,
  Smartphone, ArrowRight, Shield, Globe
} from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { PageHero } from '@/components/sections/PageHero';
import { Button } from '@/components/ui/button';
import { CampaignBanner } from '@/components/sections/CampaignBanner';
import contaBasicaImg from '@/assets/campaigns/conta-basica.jpg';
import leasingAutoImg from '@/assets/campaigns/leasing-auto.jpg';

const products = [
  {
    icon: Wallet,
    title: 'Contas',
    description: 'Conta Básica ou Simplificada com acesso fácil a serviços bancários, sem depósito inicial obrigatório. Gerencie o seu dinheiro com segurança e conveniência.',
    features: ['Conta Básica', 'Conta Simplificada', 'Conta Salário', 'Conta Moeda Estrangeira'],
  },
  {
    icon: PiggyBank,
    title: 'Poupanças',
    description: 'Soluções de poupança flexíveis para alcançar os seus objectivos financeiros com taxas competitivas.',
    features: ['Depósitos a Prazo', 'Poupança Programada', 'Certificados de Depósito'],
  },
  {
    icon: CreditCard,
    title: 'Cartões',
    description: 'Cartões de débito e crédito Visa com benefícios exclusivos, segurança garantida e aceitação internacional.',
    features: ['Cartão de Débito Visa', 'Cartão de Crédito Visa', 'Cartão Pré-pago'],
  },
  {
    icon: Home,
    title: 'Crédito Habitação',
    description: 'Realize o sonho da sua casa própria com as condições competitivas do Nedbank para crédito imobiliário.',
    features: ['Crédito Habitação', 'Crédito Imóveis', 'Crédito com Reserva de Propriedade'],
  },
  {
    icon: Car,
    title: 'Leasing',
    description: 'Leasing mobiliário e imobiliário com condições especiais para a aquisição dos seus bens.',
    features: ['Leasing Mobiliário', 'Leasing Imobiliário', 'Leasing Automóvel Especial'],
    href: '/leasing',
  },
  {
    icon: Calculator,
    title: 'Crédito Pessoal',
    description: 'Crédito pessoal com taxas competitivas para realizar os seus projectos e necessidades financeiras.',
    features: ['Crédito Pessoal', 'Crédito Educação', 'Descoberto Autorizado'],
  },
  {
    icon: Smartphone,
    title: 'Serviços Digitais',
    description: 'Nedbank Online e App para gerir as suas finanças a qualquer hora, em qualquer lugar, com total segurança.',
    features: ['Nedbank Online', 'App Nedbank', 'Nedbank Call Me', 'SMS Banking'],
    href: '/digital',
  },
  {
    icon: Globe,
    title: 'Transferências Internacionais',
    description: 'Envie e receba dinheiro de e para o exterior com taxas cambiais competitivas.',
    features: ['Transferências SWIFT', 'Câmbio de Moeda', 'Western Union'],
    href: '/cambios',
  },
];

export default function Particulares() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <PageLayout>
      <PageHero
        title="Particulares"
        subtitle="Soluções Pessoais"
        description="Contas, poupanças, cartões, crédito pessoal e habitação. Tudo o que precisa para gerir as suas finanças pessoais com facilidade e segurança."
      />

      {/* Conta Básica Campaign */}
      <section className="py-8 lg:py-12 bg-background">
        <div className="section-padding">
          <div className="container-wide">
            <CampaignBanner
              image={contaBasicaImg}
              alt="Conta Básica ou Simplificada - Menos burocracias, mais tempo para o que realmente importa"
            />
          </div>
        </div>
      </section>

      <section ref={ref} className="py-16 lg:py-24 bg-background">
        <div className="section-padding">
          <div className="container-wide">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product, index) => {
                const cardContent = (
                  <motion.div
                    key={product.title}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    className="group p-6 bg-card rounded-2xl border border-border hover:border-primary/30 hover:shadow-card-hover transition-all duration-500 h-full"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors duration-300">
                      <product.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{product.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">{product.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {product.features.map((f) => (
                        <span key={f} className="px-2.5 py-1 rounded-full bg-muted text-xs font-medium text-muted-foreground">
                          {f}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );

                if (product.href) {
                  return <Link key={product.title} to={product.href} className="block">{cardContent}</Link>;
                }
                return <div key={product.title}>{cardContent}</div>;
              })}
            </div>

            {/* Leasing Campaign */}
            <div className="mt-12">
              <Link to="/leasing">
                <CampaignBanner
                  image={leasingAutoImg}
                  alt="Leasing Automóvel e Equipamento - Explore o mundo sem medos"
                />
              </Link>
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-16 text-center"
            >
              <div className="inline-flex flex-col sm:flex-row items-center gap-4">
                <Link to="/contactos">
                  <Button variant="institutional" size="lg" className="group">
                    Abrir Conta
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
                <Link to="/contactos">
                  <Button variant="institutionalOutline" size="lg">
                    Fale Connosco
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Security banner */}
      <section className="py-12 bg-muted/50">
        <div className="section-padding">
          <div className="container-wide flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
              <Shield className="w-7 h-7 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-1">Segurança Garantida</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                O Nedbank Moçambique utiliza tecnologias de ponta para proteger as suas transacções e dados pessoais. A sua segurança é a nossa prioridade.
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
