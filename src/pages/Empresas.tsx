import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2, Wallet, TrendingUp, CreditCard, Globe,
  Landmark, ArrowRight, Briefcase, BarChart3
} from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { PageHero } from '@/components/sections/PageHero';
import { Button } from '@/components/ui/button';

const products = [
  {
    icon: Wallet,
    title: 'Contas Empresariais',
    description: 'Contas à ordem para empresas com soluções integradas de gestão de tesouraria e pagamentos.',
    features: ['Conta Corrente', 'Conta Moeda Estrangeira', 'Conta Escrow'],
  },
  {
    icon: TrendingUp,
    title: 'Investimentos',
    description: 'Soluções de investimento para maximizar o retorno dos excedentes de tesouraria da sua empresa.',
    features: ['Depósitos a Prazo', 'Bilhetes do Tesouro', 'Obrigações do Tesouro'],
  },
  {
    icon: CreditCard,
    title: 'Cartões Empresariais',
    description: 'Cartões de débito e crédito para empresas com controlo centralizado de despesas.',
    features: ['Cartão Débito Empresa', 'Cartão Crédito Empresa'],
  },
  {
    icon: Landmark,
    title: 'Gestão de Tesouraria',
    description: 'Ferramentas avançadas para gestão eficiente do fluxo de caixa e liquidez da sua empresa.',
    features: ['Cash Management', 'Pagamentos em Massa', 'Cobranças', 'Reconciliação'],
  },
  {
    icon: Briefcase,
    title: 'Crédito Empresarial',
    description: 'Linhas de crédito, empréstimos e financiamento para o crescimento do seu negócio.',
    features: ['Crédito PME', 'Financiamento de Projectos', 'Garantias Bancárias', 'Descoberto'],
  },
  {
    icon: Globe,
    title: 'Internacional',
    description: 'Soluções para comércio internacional, câmbio e operações transfronteiriças.',
    features: ['Cartas de Crédito', 'Cobranças Documentárias', 'Forex', 'Remessas'],
  },
  {
    icon: BarChart3,
    title: 'Serviços',
    description: 'Serviços bancários digitais e presenciais para a operação eficiente da sua empresa.',
    features: ['Nedbank Online Empresas', 'Terminais POS', 'Folha de Salários'],
  },
];

export default function Empresas() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <PageLayout>
      <PageHero
        title="Empresas"
        subtitle="Soluções Corporativas"
        icon={Building2}
        description="Contas empresariais, investimentos, gestão de tesouraria, crédito e serviços internacionais para o crescimento sustentável do seu negócio."
      />

      <section ref={ref} className="py-16 lg:py-24 bg-background">
        <div className="section-padding">
          <div className="container-wide">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product, index) => (
                <motion.div
                  key={product.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group p-6 bg-card rounded-2xl border border-border hover:border-primary/30 hover:shadow-card-hover transition-all duration-500"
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
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-16 text-center"
            >
              <div className="inline-flex flex-col sm:flex-row items-center gap-4">
                <Link to="/contactos">
                  <Button variant="institutional" size="lg" className="group">
                    Abrir Conta Empresa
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
    </PageLayout>
  );
}
