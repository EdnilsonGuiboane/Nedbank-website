import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, RefreshCw, Clock, Globe, ArrowRight } from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { PageHero } from '@/components/sections/PageHero';
import { Button } from '@/components/ui/button';

const rates = [
  { currency: 'USD', name: 'Dólar Americano', flag: '🇺🇸', buy: '63.25', sell: '64.50' },
  { currency: 'EUR', name: 'Euro', flag: '🇪🇺', buy: '74.56', sell: '76.04' },
  { currency: 'ZAR', name: 'Rand Sul-Africano', flag: '🇿🇦', buy: '3.91', sell: '3.99' },
  { currency: 'GBP', name: 'Libra Esterlina', flag: '🇬🇧', buy: '86.17', sell: '87.88' },
];

const referenceRates = [
  { label: 'PLR', value: '15,70%', description: 'Prime Lending Rate' },
  { label: 'FPC', value: '12,25%', description: 'Facilidade Permanente de Cedência' },
  { label: 'FPD', value: '6,25%', description: 'Facilidade Permanente de Depósito' },
  { label: 'Taxa MIMO', value: '9,25%', description: 'Taxa de Política Monetária' },
];

const services = [
  { title: 'Câmbio Manual', description: 'Compra e venda de notas e moeda estrangeira nos nossos balcões.' },
  { title: 'Transferências Internacionais', description: 'Envie e receba dinheiro de qualquer parte do mundo via SWIFT.' },
  { title: 'Operações Documentárias', description: 'Cartas de crédito e cobranças documentárias para comércio internacional.' },
  { title: 'Cobertura de Risco Cambial', description: 'Proteja o seu negócio contra flutuações das taxas de câmbio.' },
];

export default function Cambios() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <PageLayout>
      <PageHero
        title="Câmbios"
        subtitle="Operações Cambiais"
        icon={Globe}
        description="Taxas competitivas para todas as suas operações cambiais. Consulte as taxas de câmbio e de referência actualizadas."
      />

      <section ref={ref} className="py-16 lg:py-24 bg-background">
        <div className="section-padding">
          <div className="container-wide">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Exchange rates table */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-1">Taxas de Câmbio</h2>
                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                      <Clock className="w-4 h-4" /> Valores indicativos
                    </p>
                  </div>
                  <button className="p-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors" aria-label="Atualizar">
                    <RefreshCw className="w-5 h-5 text-muted-foreground" />
                  </button>
                </div>

                <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-card">
                  <div className="grid grid-cols-4 gap-4 px-6 py-4 bg-muted/50 text-sm font-medium text-muted-foreground">
                    <div className="col-span-2">Moeda</div>
                    <div className="text-right">Compra</div>
                    <div className="text-right">Venda</div>
                  </div>
                  {rates.map((rate) => (
                    <div key={rate.currency} className="grid grid-cols-4 gap-4 px-6 py-4 border-t border-border hover:bg-muted/30 transition-colors">
                      <div className="col-span-2 flex items-center gap-3">
                        <span className="text-2xl">{rate.flag}</span>
                        <div>
                          <p className="font-semibold text-foreground">{rate.currency}</p>
                          <p className="text-sm text-muted-foreground">{rate.name}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-foreground">{rate.buy}</p>
                        <p className="text-xs text-muted-foreground">MZN</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-foreground">{rate.sell}</p>
                        <p className="text-xs text-muted-foreground">MZN</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Reference rates */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h2 className="text-2xl font-bold text-foreground mb-1">Taxas de Referência</h2>
                <p className="text-sm text-muted-foreground mb-6">Taxas vigentes para o mês corrente</p>

                <div className="grid grid-cols-2 gap-4">
                  {referenceRates.map((rate) => (
                    <div key={rate.label} className="p-6 bg-card rounded-2xl border border-border shadow-card hover:shadow-card-hover transition-all duration-300 group">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                          <TrendingUp className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors" />
                        </div>
                        <span className="font-medium text-muted-foreground">{rate.label}</span>
                      </div>
                      <p className="text-3xl font-bold text-foreground mb-1">{rate.value}</p>
                      <p className="text-xs text-muted-foreground">{rate.description}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 lg:py-20 bg-muted/50">
        <div className="section-padding">
          <div className="container-wide">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground text-center mb-12">
              Serviços Cambiais
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((s, i) => (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="p-6 bg-background rounded-2xl border border-border"
                >
                  <h3 className="font-semibold text-foreground mb-2">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.description}</p>
                </motion.div>
              ))}
            </div>
            <div className="mt-12 text-center">
              <Link to="/contactos">
                <Button variant="institutional" size="lg" className="group">
                  Solicitar Informações
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
