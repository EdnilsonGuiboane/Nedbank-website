import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { TrendingUp, RefreshCw, Clock } from 'lucide-react';

const rates = [
  { currency: 'USD', name: 'Dólar Americano', flag: '🇺🇸', buy: '63.25', sell: '64.50' },
  { currency: 'EUR', name: 'Euro', flag: '🇪🇺', buy: '74.56', sell: '76.04' },
  { currency: 'ZAR', name: 'Rand Sul-Africano', flag: '🇿🇦', buy: '3.91', sell: '3.99' },
  { currency: 'GBP', name: 'Libra Esterlina', flag: '🇬🇧', buy: '86.17', sell: '87.88' },
];

const referenceRates = [
  { label: 'PLR', value: '15,70%' },
  { label: 'FPC', value: '12,25%' },
  { label: 'FPD', value: '6,25%' },
  { label: 'Taxa MIMO', value: '9,25%' },
];

export function ExchangeRates() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section ref={containerRef} className="py-24 lg:py-32 bg-background relative">
      <div className="section-padding">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Exchange Rates */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
                    Taxas de Câmbio
                  </h2>
                  <p className="text-muted-foreground flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Valores indicativos
                  </p>
                </div>
                <Link to="/cambios" className="p-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors" aria-label="Ver mais câmbios">
                  <RefreshCw className="w-5 h-5 text-muted-foreground" />
                </Link>
              </div>

              <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-card">
                <div className="grid grid-cols-4 gap-4 px-6 py-4 bg-muted/50 text-sm font-medium text-muted-foreground">
                  <div className="col-span-2">Moeda</div>
                  <div className="text-right">Compra</div>
                  <div className="text-right">Venda</div>
                </div>
                {rates.map((rate, index) => (
                  <motion.div
                    key={rate.currency}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="grid grid-cols-4 gap-4 px-6 py-4 border-t border-border hover:bg-muted/30 transition-colors"
                  >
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
                  </motion.div>
                ))}
              </div>

              <div className="mt-4 text-center">
                <Link to="/cambios" className="text-sm font-medium text-primary hover:underline">
                  Ver todas as taxas →
                </Link>
              </div>
            </motion.div>

            {/* Reference Rates */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="mb-8">
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Taxas de Referência</h2>
                <p className="text-muted-foreground">Taxas vigentes para o mês corrente</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {referenceRates.map((rate, index) => (
                  <motion.div
                    key={rate.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                    className="p-6 bg-card rounded-2xl border border-border shadow-card hover:shadow-card-hover transition-all duration-300 group"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                        <TrendingUp className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                      </div>
                      <span className="font-medium text-muted-foreground">{rate.label}</span>
                    </div>
                    <p className="text-3xl font-bold text-foreground">{rate.value}</p>
                  </motion.div>
                ))}
              </div>

              {/* Simuladores */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.6 }}
                className="mt-8 p-6 bg-gradient-hero rounded-2xl text-primary-foreground"
              >
                <h3 className="font-semibold text-lg mb-2">Simuladores</h3>
                <p className="text-primary-foreground/80 text-sm mb-4">
                  Calcule as condições do seu crédito pessoal, habitação ou leasing.
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: 'Crédito Pessoal', href: '/particulares' },
                    { label: 'Habitação', href: '/particulares' },
                    { label: 'Leasing', href: '/leasing' },
                  ].map((item) => (
                    <Link
                      key={item.label}
                      to={item.href}
                      className="px-4 py-2 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 text-sm font-medium transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
