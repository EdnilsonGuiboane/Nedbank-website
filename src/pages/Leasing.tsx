import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Car, Building2, Calculator, Clock, ArrowRight, CheckCircle } from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { PageHero } from '@/components/sections/PageHero';
import { Button } from '@/components/ui/button';
import { CampaignBanner } from '@/components/sections/CampaignBanner';
import leasingAutoImg from '@/assets/campaigns/leasing-auto.jpg';
import leasingPrazoImg from '@/assets/campaigns/leasing-prazo.jpg';
import leasingSimulacaoImg from '@/assets/campaigns/leasing-simulacao.jpg';
import plrInfoImg from '@/assets/campaigns/plr-info.jpg';

const leasingTypes = [
  {
    icon: Car,
    title: 'Leasing Automóvel',
    description: 'Adquira o seu veículo novo ou usado com condições especiais. Prazo mínimo de 18 meses, até 60 meses para bens usados e até 84 meses para bens novos.',
    features: [
      'Bens novos: PLR SF - 1,50% (spread)',
      'Bens usados: PLR SF + 0,00% (spread)',
      'Valor 1ª Renda: 10% - 60% (novos) / 20% - 60% (usados)',
      'Valor residual: 2% - 10%',
    ],
  },
  {
    icon: Building2,
    title: 'Leasing de Equipamento',
    description: 'Financie equipamentos para o seu negócio ou uso pessoal com condições adaptadas às suas necessidades.',
    features: [
      'Equipamento industrial e comercial',
      'Condições flexíveis de pagamento',
      'Prazos ajustados ao tipo de equipamento',
      'Assistência especializada',
    ],
  },
];

const simulationData = {
  valorBem: 'MZN 1.000.000,00',
  prazo: '60 meses',
  valor1Renda: '20% (MZN 200.000,00)',
  valorResidual: '2% (MZN 20.000,00)',
  bemNovo: {
    taeg: '20,58%',
    plr: 'PLR SF 17,40% - spread -1,50%',
    rendaMensal: 'MZN 19.191,67',
  },
  bemUsado: {
    taeg: '22,08%',
    plr: 'PLR SF 17,40% - spread 0,00%',
    rendaMensal: 'MZN 19.843,16',
  },
  comissao: 'MZN 15.000,00',
  premioSeguro: 'MZN 35.000,00',
};

const conditions = [
  'Comissão de organização de processo: 1,50% (sobre o valor da operação), com mínimo de MZN 4.000,00 e máximo de MZN 15.000,00',
  'Liquidação antecipada parcial: 3,00%',
  'Liquidação antecipada total: 5,00% (ambas incidem sobre o montante liquidado antecipadamente)',
  'Prémio anual seguro: mín. 3,50% (sobre o valor do bem, sujeito a variação)',
  'Prazo da Campanha: 18 meses',
  'Seguro obrigatório, podendo ser contratado numa seguradora à sua escolha',
];

export default function Leasing() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <PageLayout>
      <PageHero
        title="Leasing Automóvel e Equipamento"
        subtitle="Explore o mundo sem medos"
        icon={Car}
        description="Dedique o seu tempo ao que realmente importa. Soluções de leasing com condições competitivas para veículos novos, usados e equipamentos."
      />

      {/* Campaign Hero Banner */}
      <section className="py-8 lg:py-12 bg-background">
        <div className="section-padding">
          <div className="container-wide">
            <CampaignBanner
              image={leasingAutoImg}
              alt="Leasing Automóvel e Equipamento - Explore o mundo sem medos"
            />
          </div>
        </div>
      </section>

      {/* Leasing Types */}
      <section ref={ref} className="py-16 lg:py-24 bg-background">
        <div className="section-padding">
          <div className="container-wide">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {leasingTypes.map((type, index) => (
                <motion.div
                  key={type.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="group p-8 bg-card rounded-2xl border border-border hover:border-primary/30 hover:shadow-card-hover transition-all duration-500"
                >
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                    <type.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{type.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">{type.description}</p>
                  <ul className="space-y-3">
                    {type.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Simulation Example */}
      <section className="py-16 lg:py-24 bg-muted/50">
        <div className="section-padding">
          <div className="container-wide">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Calculator className="w-6 h-6 text-primary" />
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Simulação de Leasing</h2>
                  </div>

                  <div className="bg-card rounded-2xl border border-border p-6 lg:p-8 space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Valor do Bem</p>
                        <p className="text-lg font-semibold text-foreground">{simulationData.valorBem}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Prazo</p>
                        <p className="text-lg font-semibold text-foreground">{simulationData.prazo}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Valor 1ª Renda</p>
                        <p className="text-lg font-semibold text-foreground">{simulationData.valor1Renda}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Valor Residual</p>
                        <p className="text-lg font-semibold text-foreground">{simulationData.valorResidual}</p>
                      </div>
                    </div>

                    <div className="border-t border-border pt-6 space-y-4">
                      <div className="p-4 bg-primary/5 rounded-xl">
                        <p className="text-sm font-medium text-primary mb-2">Bem Novo</p>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div>
                            <p className="text-muted-foreground">TAEG</p>
                            <p className="font-semibold text-foreground">{simulationData.bemNovo.taeg}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Renda Mensal</p>
                            <p className="font-semibold text-foreground">{simulationData.bemNovo.rendaMensal}</p>
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground mt-2">{simulationData.bemNovo.plr}</p>
                      </div>

                      <div className="p-4 bg-muted rounded-xl">
                        <p className="text-sm font-medium text-foreground mb-2">Bem Usado</p>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div>
                            <p className="text-muted-foreground">TAEG</p>
                            <p className="font-semibold text-foreground">{simulationData.bemUsado.taeg}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Renda Mensal</p>
                            <p className="font-semibold text-foreground">{simulationData.bemUsado.rendaMensal}</p>
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground mt-2">{simulationData.bemUsado.plr}</p>
                      </div>
                    </div>

                    <div className="border-t border-border pt-4 grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Comissão de organização</p>
                        <p className="font-semibold text-foreground">{simulationData.comissao}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Prémio anual seguro</p>
                        <p className="font-semibold text-foreground">{simulationData.premioSeguro}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              <div className="space-y-6">
                <CampaignBanner image={leasingSimulacaoImg} alt="Simulação de Leasing - detalhes" />
                <CampaignBanner image={leasingPrazoImg} alt="Leasing - Prazo e condições" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conditions */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="section-padding">
          <div className="container-wide">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <Clock className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl font-bold text-foreground">Termos e Condições</h2>
                </div>
                <div className="bg-card rounded-2xl border border-border p-6 lg:p-8">
                  <ul className="space-y-4">
                    {conditions.map((c, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <CampaignBanner image={plrInfoImg} alt="Prime Rate do Sistema Financeiro Moçambicano" />
                <p className="mt-4 text-xs text-muted-foreground leading-relaxed">
                  Prime Rate do Sistema Financeiro Moçambicano (PLR SF) é de 17,40%, tendo entrado em vigor no dia 1 de Julho de 2025. Sujeito a alteração.
                </p>
              </div>
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mt-16 text-center"
            >
              <p className="text-muted-foreground mb-6">
                Para mais detalhes, informe-se no Nedbank Moçambique. Visite já um balcão ou ligue-nos para o 800 488 400.
              </p>
              <div className="inline-flex flex-col sm:flex-row items-center gap-4">
                <Link to="/contactos">
                  <Button variant="institutional" size="lg" className="group">
                    Solicitar Leasing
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
