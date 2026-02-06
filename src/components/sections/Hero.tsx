import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Real Nedbank carousel images
import slide1 from '@/assets/hero/slide-1.jpg';
import slide2 from '@/assets/hero/slide-2.jpg';
import slide3 from '@/assets/hero/slide-3.jpg';
import slide4 from '@/assets/hero/slide-4.jpg';
import slide5 from '@/assets/hero/slide-5.jpg';

const slides = [
  { 
    image: slide1, 
    objectPosition: 'center center',
  },
  { 
    image: slide2, 
    objectPosition: 'center center',
  },
  { 
    image: slide3, 
    objectPosition: 'center center',
  },
  { 
    image: slide4, 
    objectPosition: 'center center',
  },
  { 
    image: slide5, 
    objectPosition: 'center center',
  },
];

const SLIDE_DURATION = 6000;

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Auto-advance slides
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, SLIDE_DURATION);
    return () => clearInterval(interval);
  }, [isPaused]);

  const goToSlide = (index: number) => setCurrentSlide(index);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);

  return (
    <>
      {/* Hero Section - Split Layout */}
      <section
        ref={heroRef}
        className="relative min-h-[85vh] lg:min-h-screen bg-background overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="h-full flex flex-col lg:flex-row">
          {/* Left: UI Zone */}
          <motion.div
            className="relative z-10 flex-1 lg:w-[55%] flex flex-col justify-center px-6 sm:px-10 lg:px-16 xl:px-24 py-16 lg:py-0"
            style={{ y: textY, opacity: textOpacity }}
          >
            {/* Decorative accent */}
            <motion.div
              className="absolute top-0 left-0 w-1 h-32 bg-primary"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
              style={{ originY: 0 }}
            />

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-6"
            >
              <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase bg-primary/10 text-primary border border-primary/20">
                Nedbank Moçambique
              </span>
            </motion.div>

            {/* Main headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground leading-[1.1] tracking-tight mb-6"
            >
              Soluções financeiras
              <span className="block text-primary">que simplificam</span>
              o seu futuro
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="text-lg sm:text-xl text-muted-foreground max-w-lg mb-10 leading-relaxed"
            >
              Menos burocracia, mais possibilidades. Descubra produtos e serviços 
              bancários desenhados para particulares e empresas em Moçambique.
            </motion.p>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span>Banco de confiança</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span>Presença internacional</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span>Soluções digitais</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Image Panel */}
          <div className="relative lg:w-[45%] h-[50vh] lg:h-auto">
            {/* Image container with subtle corner radius on desktop */}
            <div className="absolute inset-0 lg:inset-y-8 lg:right-8 lg:left-0 lg:rounded-l-3xl overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: 'easeInOut' }}
                  className="absolute inset-0"
                >
                  <img
                    src={slides[currentSlide].image}
                    alt=""
                    className="w-full h-full object-cover"
                    style={{ objectPosition: slides[currentSlide].objectPosition }}
                    draggable={false}
                    loading={currentSlide === 0 ? 'eager' : 'lazy'}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Subtle gradient overlay for depth */}
              <div className="absolute inset-0 bg-gradient-to-r from-background/20 via-transparent to-transparent lg:rounded-l-3xl pointer-events-none" />

              {/* Navigation arrows */}
              <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-4 pointer-events-none">
                <button
                  onClick={prevSlide}
                  className="pointer-events-auto w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center text-foreground/70 hover:text-foreground hover:bg-background transition-all duration-200 shadow-lg"
                  aria-label="Imagem anterior"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextSlide}
                  className="pointer-events-auto w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center text-foreground/70 hover:text-foreground hover:bg-background transition-all duration-200 shadow-lg"
                  aria-label="Próxima imagem"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Progress dots */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      index === currentSlide
                        ? 'w-8 bg-background'
                        : 'w-1.5 bg-background/50 hover:bg-background/70'
                    }`}
                    aria-label={`Ir para imagem ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Action Bar - Below Hero */}
      <section className="relative bg-background border-b border-border/50">
        <div className="container-wide section-padding py-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-between gap-4"
          >
            <p className="text-muted-foreground text-sm sm:text-base text-center sm:text-left">
              Comece hoje a construir o seu futuro financeiro connosco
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
          </motion.div>
        </div>
      </section>
    </>
  );
}
