import { PageLayout } from '@/components/layout/PageLayout';
import { Hero } from '@/components/sections/Hero';
import { Services } from '@/components/sections/Services';
import { Segments } from '@/components/sections/Segments';
import { ExchangeRates } from '@/components/sections/ExchangeRates';
import { About } from '@/components/sections/About';
import { Contact } from '@/components/sections/Contact';

const Index = () => {
  return (
    <PageLayout>
      <Hero />
      <Services />
      <Segments />
      <ExchangeRates />
      <About />
      <Contact />
    </PageLayout>
  );
};

export default Index;
