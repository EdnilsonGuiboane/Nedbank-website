import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Smartphone, Monitor, MessageCircle, Bell,
  Shield, Zap, Lock, ArrowRight
} from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { PageHero } from '@/components/sections/PageHero';
import { Button } from '@/components/ui/button';
import { CampaignBanner } from '@/components/sections/CampaignBanner';
import appInspirarImg from '@/assets/campaigns/app-inspirar.jpg';
import inovacaoImg from '@/assets/campaigns/inovacao.jpg';

const features = [
  {
    icon: Monitor,
    title: 'Nedbank Online',
    description: 'Aceda à sua conta através do computador. Consulte saldos, faça transferências, pague serviços e gerencie as suas finanças a partir de qualquer navegador.',
  },
  {
    icon: Smartphone,
    title: 'App Nedbank',
    description: 'Tenha o banco no bolso. A aplicação móvel do Nedbank permite-lhe realizar operações bancárias de forma rápida e segura no seu smartphone.',
  },
  {
    icon: MessageCircle,
    title: 'Nedbank Call Me',
    description: 'Solicite uma chamada gratuita do Nedbank. A nossa equipa liga-lhe sem qualquer custo para si, quando e onde precisar.',
  },
  {
    icon: Bell,
    title: 'SMS Banking',
    description: 'Receba notificações das suas transacções por SMS. Mantenha-se informado sobre todos os movimentos da sua conta em tempo real.',
  },
];

const benefits = [
  { icon: Zap, title: 'Rápido', description: 'Operações instantâneas, 24 horas por dia, 7 dias por semana.' },
  { icon: Shield, title: 'Seguro', description: 'Tecnologia de encriptação avançada para proteger as suas transacções.' },
  { icon: Lock, title: 'Privado', description: 'Os seus dados são tratados com total confidencialidade e conformidade.' },
];

export default function DigitalBanking() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <PageLayout>
      <PageHero
        title="Digital Banking"
        subtitle="Banca Digital"
        icon={Smartphone}
        description="Gerencie as suas finanças a qualquer hora, em qualquer lugar, com as soluções digitais do Nedbank Moçambique."
      />

      {/* App Campaign */}
      <section className="py-8 lg:py-12 bg-background">
        <div className="section-padding">
          <div className="container-wide">
            <CampaignBanner
              image={appInspirarImg}
              alt="Obrigado por nos inspirar - Inovamos por si, pela sua liberdade e qualidade de vida"
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section ref={ref} className="py-16 lg:py-24 bg-background">
        <div className="section-padding">
          <div className="container-wide">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group p-8 bg-card rounded-2xl border border-border hover:border-primary/30 hover:shadow-card-hover transition-all duration-500"
                >
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                    <feature.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Innovation Campaign */}
      <section className="py-8 lg:py-12 bg-muted/50">
        <div className="section-padding">
          <div className="container-wide">
            <CampaignBanner
              image={inovacaoImg}
              alt="Inovamos para que invista o seu tempo no que realmente importa"
            />
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 lg:py-20 bg-muted/50">
        <div className="section-padding">
          <div className="container-wide">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground text-center mb-12">
              Porquê escolher a Banca Digital Nedbank?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {benefits.map((b, i) => (
                <motion.div
                  key={b.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <b.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{b.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{b.description}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-muted-foreground mb-6">
                Active o Nedbank Online hoje e comece a gerir as suas finanças digitalmente.
              </p>
              <div className="inline-flex flex-col sm:flex-row gap-4">
                <Button variant="institutional" size="lg" className="group">
                  Activar Nedbank Online
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
                <Link to="/contactos">
                  <Button variant="institutionalOutline" size="lg">
                    Precisa de Ajuda?
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
