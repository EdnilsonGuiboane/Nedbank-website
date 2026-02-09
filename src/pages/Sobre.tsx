import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Users, Building2, Globe, Award, Eye, Target, Heart, ArrowRight } from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { PageHero } from '@/components/sections/PageHero';
import { Button } from '@/components/ui/button';
import { CampaignBanner } from '@/components/sections/CampaignBanner';
import premioImg from '@/assets/campaigns/premio-global-finance.jpg';

const stats = [
  { icon: Users, value: '50+', label: 'Anos de Experiência' },
  { icon: Building2, value: '30+', label: 'Balcões em Moçambique' },
  { icon: Globe, value: '6', label: 'Países em África' },
  { icon: Award, value: 'AAA', label: 'Rating de Confiança' },
];

const values = [
  { icon: Eye, title: 'Visão', description: 'Ser o fornecedor de serviços financeiros mais admirado em África pela nossa equipa, os nossos clientes, accionistas, reguladores e comunidades.' },
  { icon: Target, title: 'Propósito', description: 'Usar o nosso expertise financeiro para o bem dos indivíduos, das famílias, dos negócios e da sociedade.' },
  { icon: Heart, title: 'Essência', description: 'Somos especialistas em dinheiro empenhados em fazer bem.' },
];

const links = [
  { title: 'Preçário', description: 'Consulte as tabelas de preços e comissões dos nossos produtos e serviços.', href: '#' },
  { title: 'Recrutamento', description: 'Junte-se à nossa equipa. Conheça as oportunidades de carreira no Nedbank Moçambique.', href: '#' },
  { title: 'Sala de Imprensa', description: 'Notícias, comunicados e informações institucionais sobre o Nedbank Moçambique.', href: '#' },
  { title: 'Relatórios', description: 'Relatórios anuais e informações financeiras do Nedbank Moçambique.', href: '#' },
];

export default function Sobre() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <PageLayout>
      <PageHero
        title="Nedbank Moçambique"
        subtitle="Outra forma de ver o dinheiro"
        description="O Nedbank Moçambique faz parte do Nedbank Group, um dos maiores grupos financeiros de África, com uma presença consolidada em Moçambique."
      />

      {/* Award Campaign */}
      <section className="py-8 lg:py-12 bg-background">
        <div className="section-padding">
          <div className="container-wide">
            <CampaignBanner
              image={premioImg}
              alt="Nedbank - Banco mais inovador de África pela Global Finance 2025"
            />
          </div>
        </div>
      </section>

      {/* Identity */}
      <section ref={ref} className="py-16 lg:py-24 bg-background">
        <div className="section-padding">
          <div className="container-wide">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">A Nossa Identidade</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  O dinheiro bem gerido pode fazer a diferença na vida das pessoas. É esta visão que nos faz um banco diferente. Porque mais do que um banco, vemo-nos como especialistas em dinheiro empenhados em fazer bem.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Cada pessoa, cada família, cada empresa e cada comunidade merece atingir o seu objectivo e nós sabemos como o dinheiro pode ajudar. Às vezes é só preciso uma perspectiva diferente.
                </p>

                <div className="border-l-4 border-primary pl-6 mb-8">
                  <p className="text-lg italic text-foreground mb-2">
                    "Outra forma de ver o dinheiro."
                  </p>
                  <p className="text-sm text-muted-foreground">Assinatura Nedbank</p>
                </div>

                <p className="text-muted-foreground leading-relaxed">
                  A segurança, a excelência, a inovação e o rigor regem a nossa actividade. A proximidade, a simplicidade e a conveniência definem a forma como construímos e desenvolvemos os nossos serviços.
                </p>
              </motion.div>

              {/* Values */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="space-y-6"
              >
                {values.map((v) => (
                  <div key={v.title} className="p-6 bg-card rounded-2xl border border-border">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <v.icon className="w-5 h-5 text-primary" />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground">{v.title}</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">{v.description}</p>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 lg:py-20 bg-gradient-dark text-primary-foreground">
        <div className="section-padding">
          <div className="container-wide">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="text-center p-6"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary-foreground/10 flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <p className="text-4xl font-bold mb-1">{stat.value}</p>
                  <p className="text-sm text-primary-foreground/60">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Links */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="section-padding">
          <div className="container-wide">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground text-center mb-12">Informação Institucional</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {links.map((l, i) => (
                <motion.div
                  key={l.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="group p-6 bg-card rounded-2xl border border-border hover:border-primary/30 hover:shadow-card-hover transition-all duration-500"
                >
                  <h3 className="font-semibold text-foreground mb-2">{l.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{l.description}</p>
                </motion.div>
              ))}
            </div>
            <div className="mt-12 text-center">
              <Link to="/contactos">
                <Button variant="institutional" size="lg" className="group">
                  Fale Connosco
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
