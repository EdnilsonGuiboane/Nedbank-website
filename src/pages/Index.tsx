import { PageLayout } from '@/components/layout/PageLayout';
import { Hero } from '@/components/sections/Hero';
import { Services } from '@/components/sections/Services';
import { Segments } from '@/components/sections/Segments';
import { ExchangeRates } from '@/components/sections/ExchangeRates';
import { About } from '@/components/sections/About';
import { Contact } from '@/components/sections/Contact';
import { CampaignBanner } from '@/components/sections/CampaignBanner';
import premioImg from '@/assets/campaigns/premio-global-finance.jpg';
import inovacaoImg from '@/assets/campaigns/inovacao.jpg';

const Index = () => {
  return (
    <PageLayout>
      <Hero />

      {/* Award Campaign */}
      <section className="py-8 lg:py-12 bg-background">
        <div className="section-padding">
          <div className="container-wide">
            <CampaignBanner
              image="/website.jpg"
              alt="Nedbank - Banco mais inovador de África pela Global Finance 2025"
            />
          </div>
        </div>
      </section>

      <Services />
      <Segments />
      <ExchangeRates />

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

      <About />
      <Contact />
    </PageLayout>
  );
};

export default Index;
