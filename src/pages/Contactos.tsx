import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, Shield } from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { PageHero } from '@/components/sections/PageHero';
import { ContactForm } from '@/components/sections/ContactForm';
import { CampaignBanner } from '@/components/sections/CampaignBanner';
import contactoInfoImg from '@/assets/campaigns/contacto-info.jpg';

const contactMethods = [
  {
    icon: Phone,
    title: 'Linha Verde (Grátis)',
    value: '800 488 400',
    description: 'Chamada gratuita de qualquer rede',
    href: 'tel:800488400',
  },
  {
    icon: Phone,
    title: 'Linha Tarifada',
    value: '21 488 488',
    description: 'Custo de chamada local',
    href: 'tel:21488488',
  },
  {
    icon: MessageCircle,
    title: 'Nedbank Call Me',
    value: 'Solicitar chamada',
    description: 'Nós ligamos para si gratuitamente',
    href: '#',
  },
  {
    icon: MapPin,
    title: 'Rede de Balcões',
    value: '30+ Localizações',
    description: 'Encontre o balcão mais próximo',
    href: '#',
  },
  {
    icon: Clock,
    title: 'Horário',
    value: 'Seg-Sex 8h-15h',
    description: 'Horário geral de atendimento',
    href: '#',
  },
  {
    icon: Mail,
    title: 'Email',
    value: 'info@nedbank.co.mz',
    description: 'Resposta em até 48h úteis',
    href: 'mailto:info@nedbank.co.mz',
  },
];

const securityTips = [
  'Actualize frequentemente o seu sistema operativo.',
  'Utilize um antivírus e mantenha-o sempre actualizado.',
  'Instale um programa anti-spyware.',
  'Utilize um firewall sempre ligado.',
  'Mantenha a confidencialidade dos seus dados pessoais.',
  'Verifique sempre a origem dos e-mails recebidos.',
  'Termine sempre a sua sessão no Nedbank Online.',
];

export default function Contactos() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <PageLayout>
      <PageHero
        title="Contactos & Apoio ao Cliente"
        subtitle="Estamos aqui para ajudar"
        icon={Phone}
        description="A nossa equipa de apoio ao cliente está disponível para responder a todas as suas questões. Contacte-nos por telefone, email ou visite um dos nossos balcões."
      />

      {/* Contact Campaign */}
      <section className="py-8 lg:py-12 bg-background">
        <div className="section-padding">
          <div className="container-wide">
            <CampaignBanner
              image={contactoInfoImg}
              alt="Para mais detalhes, informe-se no Nedbank Moçambique"
            />
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section ref={ref} className="py-16 lg:py-24 bg-background">
        <div className="section-padding">
          <div className="container-wide">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              {contactMethods.map((method, index) => (
                <motion.a
                  key={method.title}
                  href={method.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="p-6 bg-card rounded-2xl border border-border shadow-card hover:shadow-card-hover hover:border-primary/30 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors duration-300">
                    <method.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">{method.title}</p>
                  <p className="text-xl font-semibold text-foreground mb-1">{method.value}</p>
                  <p className="text-sm text-muted-foreground">{method.description}</p>
                </motion.a>
              ))}
            </div>

            {/* Form + Security */}
            <div className="grid lg:grid-cols-5 gap-12">
              <div className="lg:col-span-3">
                <h2 className="text-2xl font-bold text-foreground mb-6">Envie-nos uma mensagem</h2>
                <ContactForm />
              </div>
              <div className="lg:col-span-2">
                <h2 className="text-2xl font-bold text-foreground mb-6">Segurança Online</h2>
                <div className="p-6 bg-card rounded-2xl border border-border">
                  <div className="flex items-center gap-3 mb-4">
                    <Shield className="w-6 h-6 text-primary" />
                    <p className="font-semibold text-foreground">Conselhos de Segurança</p>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    A segurança na navegação online é uma das principais prioridades do Nedbank. Siga estas boas práticas:
                  </p>
                  <ul className="space-y-3">
                    {securityTips.map((tip, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                        {tip}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-sm font-medium text-primary">
                    O Nedbank Moçambique garante-lhe segurança.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
