import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect, useCallback } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Import carousel images
import slide1 from '@/assets/hero/slide-1.jpg';
import slide2 from '@/assets/hero/slide-2.jpg';
import slide3 from '@/assets/hero/slide-3.jpg';
import slide4 from '@/assets/hero/slide-4.jpg';
import slide5 from '@/assets/hero/slide-5.jpg';

interface HeroSlide {
  id: number;
  image: string;
  badge: string;
  headline: string;
  highlightedText: string;
  subtitle: string;
  cta: string;
}

const heroSlides: HeroSlide[] = [
  {
    id: 1,
    image: slide1,
    badge: 'Conta Básica ou Simplificada',
    headline: 'Menos burocracias,',
    highlightedText: 'mais tempo para o que realmente importa',
    subtitle: 'Uma conta que facilita o acesso aos serviços bancários, sem depósito inicial e ao alcance de todos.',
    cta: 'Saber mais',
  },
  {
    id: 2,
    image: slide2,
    badge: 'Inovação Digital',
    headline: 'Inovamos para que invista',
    highlightedText: 'o seu tempo no que realmente importa',
    subtitle: 'Investimos em soluções tecnológicas que simplificam o seu dia-a-dia e melhoram a sua experiência.',
    cta: 'Explorar',
  },
  {
    id: 3,
    image: slide3,
    badge: 'Compromisso',
    headline: 'Obrigado por',
    highlightedText: 'nos inspirar',
    subtitle: 'Inovamos por si, pela sua liberdade e qualidade de vida.',
    cta: 'Conhecer',
  },
  {
    id: 4,
    image: slide4,
    badge: 'Reconhecimento Internacional',
    headline: 'Um prémio para todos os Clientes',
    highlightedText: 'que confiam na nossa capacidade de inovar',
    subtitle: 'Fomos distinguidos como o Banco mais inovador de África pela Global Finance.',
    cta: 'Ver mais',
  },
  {
    id: 5,
    image: slide5,
    badge: 'Leasing Automóvel e Equipamento',
    headline: 'Explore o mundo',
    highlightedText: 'sem medos',
    subtitle: 'Dedique o seu tempo ao que realmente importa.',
    cta: 'Saber mais',
  },
];

const SLIDE_DURATION = 7000; // 7 seconds per slide

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  // Auto-advance slides
  useEffect(() => {
    if (isHovered) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setCurrentSlide((current) => (current + 1) % heroSlides.length);
          return 0;
        }
        return prev + (100 / (SLIDE_DURATION / 50));
      });
    }, 50);

    return () => clearInterval(interval);
  }, [isHovered]);

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(index);
    setProgress(0);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((current) => (current + 1) % heroSlides.length);
    setProgress(0);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((current) => (current - 1 + heroSlides.length) % heroSlides.length);
    setProgress(0);
  }, []);

  const currentSlideData = heroSlides[currentSlide];

  return (
    <section
      ref={containerRef}
      className="relative h-screen min-h-[700px] overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Image Carousel with Cinematic Zoom */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1.05 }}
          exit={{ opacity: 0, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="absolute inset-0"
          style={{ y, scale }}
        >
          <motion.img
            src={currentSlideData.image}
            alt={currentSlideData.headline}
            className="w-full h-full object-cover"
            initial={{ scale: 1 }}
            animate={{ scale: 1.08 }}
            transition={{ duration: SLIDE_DURATION / 1000, ease: 'linear' }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Gradient Overlay */}
      <div 
        className="absolute inset-0 z-10"
        style={{
          background: `linear-gradient(135deg, 
            hsla(153, 100%, 26%, 0.85) 0%, 
            hsla(153, 100%, 20%, 0.75) 40%, 
            hsla(153, 100%, 15%, 0.6) 100%)`,
        }}
      />

      {/* Additional cinematic vignette */}
      <div 
        className="absolute inset-0 z-10"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, hsla(0, 0%, 0%, 0.3) 100%)',
        }}
      />

      {/* Content Container */}
      <motion.div 
        style={{ opacity }}
        className="relative z-20 h-full flex flex-col justify-center section-padding"
      >
        <div className="container-wide">
          <div className="max-w-3xl">
            {/* Animated Badge */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`badge-${currentSlide}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                className="inline-flex items-center gap-2 mb-6"
              >
                <span className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-primary-foreground border-b-[6px] border-b-transparent" />
                <span className="text-sm font-medium tracking-wide text-primary-foreground/90 uppercase">
                  {currentSlideData.badge}
                </span>
              </motion.div>
            </AnimatePresence>

            {/* Animated Headline */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`headline-${currentSlide}`}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -40 }}
                transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
              >
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-[1.1] tracking-tight mb-4">
                  {currentSlideData.headline}
                  <br />
                  <span className="text-primary-foreground/80">
                    {currentSlideData.highlightedText}
                  </span>
                </h1>
              </motion.div>
            </AnimatePresence>

            {/* Animated Subtitle */}
            <AnimatePresence mode="wait">
              <motion.p
                key={`subtitle-${currentSlide}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
                className="text-lg sm:text-xl text-primary-foreground/80 max-w-xl mb-10 leading-relaxed"
              >
                {currentSlideData.subtitle}
              </motion.p>
            </AnimatePresence>

            {/* CTA Button with Micro-interaction */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`cta-${currentSlide}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.3 }}
              >
                <Button 
                  variant="hero" 
                  size="xl" 
                  className="group relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    {currentSlideData.cta}
                    <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                  <motion.span
                    className="absolute inset-0 bg-primary-foreground/10"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.5, ease: 'easeInOut' }}
                  />
                </Button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>

      {/* Slide Navigation Arrows */}
      <div className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-30">
        <motion.button
          onClick={prevSlide}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="w-12 h-12 rounded-full bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 flex items-center justify-center text-primary-foreground/80 hover:bg-primary-foreground/20 hover:text-primary-foreground transition-all duration-300"
          aria-label="Slide anterior"
        >
          <ChevronLeft className="w-6 h-6" />
        </motion.button>
      </div>

      <div className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-30">
        <motion.button
          onClick={nextSlide}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="w-12 h-12 rounded-full bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 flex items-center justify-center text-primary-foreground/80 hover:bg-primary-foreground/20 hover:text-primary-foreground transition-all duration-300"
          aria-label="Próximo slide"
        >
          <ChevronRight className="w-6 h-6" />
        </motion.button>
      </div>

      {/* Progress Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3">
        {heroSlides.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => goToSlide(index)}
            className="group relative h-1 rounded-full overflow-hidden transition-all duration-300"
            style={{ width: index === currentSlide ? '48px' : '24px' }}
            aria-label={`Ir para slide ${index + 1}`}
          >
            {/* Background */}
            <span className="absolute inset-0 bg-primary-foreground/30 rounded-full" />
            
            {/* Progress fill */}
            {index === currentSlide && (
              <motion.span
                className="absolute inset-0 bg-primary-foreground rounded-full origin-left"
                style={{ scaleX: progress / 100 }}
                transition={{ duration: 0.05 }}
              />
            )}
            
            {/* Completed slides */}
            {index < currentSlide && (
              <span className="absolute inset-0 bg-primary-foreground rounded-full" />
            )}
          </button>
        ))}
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-24 left-1/2 -translate-x-1/2 z-30"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex justify-center pt-2"
        >
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5], y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1 h-2 rounded-full bg-primary-foreground/50"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
