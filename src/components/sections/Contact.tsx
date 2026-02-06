import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const contactMethods = [
  {
    icon: Phone,
    title: 'Linha Verde (Grátis)',
    value: '800 488 400',
    description: 'Chamada gratuita de qualquer rede',
    href: 'tel:800488400',
    isExternal: true,
  },
  {
    icon: Phone,
    title: 'Linha Tarifada',
    value: '21 488 488',
    description: 'Custo de chamada local',
    href: 'tel:21488488',
    isExternal: true,
  },
  {
    icon: MessageCircle,
    title: 'Nedbank Call Me',
    value: 'Solicitar chamada',
    description: 'Nós ligamos para si gratuitamente',
    href: '/contactos',
    isExternal: false,
  },
  {
    icon: MapPin,
    title: 'Rede de Balcões',
    value: '30+ Localizações',
    description: 'Encontre o balcão mais próximo',
    href: '/contactos',
    isExternal: false,
  },
];

export function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section ref={containerRef} className="py-24 lg:py-32 bg-muted/50 relative">
      <div className="section-padding">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Apoio ao Cliente
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 tracking-tight">
              Estamos aqui para
              <span className="text-primary"> ajudar</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              A nossa equipa de apoio ao cliente está disponível para responder a todas as suas questões.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactMethods.map((method, index) => {
              const content = (
                <div className="p-6 bg-background rounded-2xl border border-border shadow-card hover:shadow-card-hover hover:border-primary/30 transition-all duration-300 group h-full">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors duration-300">
                    <method.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">{method.title}</p>
                  <p className="text-xl font-semibold text-foreground mb-2">{method.value}</p>
                  <p className="text-sm text-muted-foreground">{method.description}</p>
                </div>
              );

              return (
                <motion.div
                  key={method.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  {method.isExternal ? (
                    <a href={method.href}>{content}</a>
                  ) : (
                    <Link to={method.href}>{content}</Link>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* CTA Banner */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-hero p-8 md:p-12 lg:p-16"
          >
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary-foreground/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-foreground/5 rounded-full blur-2xl" />

            <div className="relative grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
                  Pronto para começar?
                </h3>
                <p className="text-primary-foreground/80 text-lg mb-6">
                  Abra a sua conta online em minutos ou visite um dos nossos balcões para um atendimento personalizado.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link to="/contactos">
                    <Button variant="hero" size="lg">Abrir Conta Online</Button>
                  </Link>
                  <Link to="/contactos">
                    <Button variant="heroOutline" size="lg">Encontrar Balcão</Button>
                  </Link>
                </div>
              </div>
              <div className="hidden md:flex justify-end">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-primary-foreground/10 rounded-xl backdrop-blur-sm">
                    <Clock className="w-8 h-8 text-primary-foreground mb-2" />
                    <p className="text-primary-foreground font-medium">24/7</p>
                    <p className="text-primary-foreground/60 text-sm">Disponível</p>
                  </div>
                  <div className="p-4 bg-primary-foreground/10 rounded-xl backdrop-blur-sm">
                    <Mail className="w-8 h-8 text-primary-foreground mb-2" />
                    <p className="text-primary-foreground font-medium">Rápido</p>
                    <p className="text-primary-foreground/60 text-sm">Resposta</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
