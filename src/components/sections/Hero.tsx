import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Primeira imagem do carousel oficial ("Menos burocracias")
import website01 from '@/assets/hero/website-01.jpg';

export function Hero() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <>
      {/* Hero (qualidade primeiro): imagem única, sem zoom/parallax/overlays) */}
      <section className="relative h-screen min-h-[600px] overflow-hidden bg-background">
        <img
          src={website01}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          style={{
            // Safe area: preservar a mensagem embebida na imagem
            objectPosition: isMobile ? 'center 25%' : 'center 30%',
          }}
          decoding="async"
          loading="eager"
          draggable={false}
        />
      </section>

      {/* Action Bar - abaixo do hero (fora da área da imagem) */}
      <section className="relative bg-background border-b border-border/50">
        <div className="container-wide section-padding py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-muted-foreground text-sm sm:text-base text-center sm:text-left">
              Descubra as soluções financeiras que simplificam o seu dia-a-dia
            </p>
            <div className="flex items-center gap-3">
              <Button variant="institutional" size="lg" className="group">
                Abrir Conta
                <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
              <Button variant="institutionalOutline" size="lg">
                Fale Connosco
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
