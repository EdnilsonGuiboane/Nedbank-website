import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, ArrowRight } from 'lucide-react';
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
  objectPosition: string;
  mobileObjectPosition: string;
}

const heroSlides: HeroSlide[] = [
  {
    id: 1,
    image: slide1,
    objectPosition: 'center 30%',
    mobileObjectPosition: 'center 25%',
  },
  {
    id: 2,
    image: slide2,
    objectPosition: 'center center',
    mobileObjectPosition: 'center 40%',
  },
  {
    id: 3,
    image: slide3,
    objectPosition: 'center center',
    mobileObjectPosition: 'center center',
  },
  {
    id: 4,
    image: slide4,
    objectPosition: 'center 40%',
    mobileObjectPosition: 'center 35%',
  },
  {
    id: 5,
    image: slide5,
    objectPosition: 'center center',
    mobileObjectPosition: 'center center',
  },
];

const SLIDE_DURATION = 7000;

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.03]);

  // Check for mobile viewport
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Auto-advance slides
  useEffect(() => {
    if (isPaused) return;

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
  }, [isPaused]);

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

  const togglePause = useCallback(() => {
    setIsPaused((prev) => !prev);
  }, []);

  const currentSlideData = heroSlides[currentSlide];

  return (
    <>
      {/* Hero Carousel Section */}
      <section
        ref={containerRef}
        className="relative h-screen min-h-[600px] overflow-hidden"
      >
        {/* Background Image Carousel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="absolute inset-0"
            style={{ y, scale }}
          >
            <motion.img
              src={currentSlideData.image}
              alt=""
              className="w-full h-full object-cover"
              style={{
                objectPosition: isMobile 
                  ? currentSlideData.mobileObjectPosition 
                  : currentSlideData.objectPosition,
              }}
              initial={{ scale: 1 }}
              animate={{ scale: isMobile ? 1.02 : 1.04 }}
              transition={{ duration: SLIDE_DURATION / 1000, ease: 'linear' }}
            />
          </motion.div>
        </AnimatePresence>

        {/* Subtle Edge Gradients for Controls Contrast - Very minimal */}
        <div 
          className="absolute inset-x-0 bottom-0 h-24 z-10 pointer-events-none"
          style={{
            background: 'linear-gradient(to top, hsla(0, 0%, 0%, 0.15) 0%, transparent 100%)',
          }}
        />

        {/* Navigation Arrows - Minimal & Glassy */}
        <motion.button
          onClick={prevSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          whileHover={{ opacity: 1, scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white/80 hover:bg-white/20 hover:text-white transition-colors duration-300"
          aria-label="Slide anterior"
        >
          <ChevronLeft className="w-5 h-5" />
        </motion.button>

        <motion.button
          onClick={nextSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          whileHover={{ opacity: 1, scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white/80 hover:bg-white/20 hover:text-white transition-colors duration-300"
          aria-label="Próximo slide"
        >
          <ChevronRight className="w-5 h-5" />
        </motion.button>

        {/* Bottom Controls: Progress + Pause */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-4">
          {/* Progress Indicators - Thin & Minimal */}
          <div className="flex items-center gap-2">
            {heroSlides.map((slide, index) => (
              <button
                key={slide.id}
                onClick={() => goToSlide(index)}
                className="group relative h-[3px] rounded-full overflow-hidden transition-all duration-300"
                style={{ width: index === currentSlide ? '32px' : '16px' }}
                aria-label={`Ir para slide ${index + 1}`}
              >
                <span className="absolute inset-0 bg-white/30 rounded-full" />
                
                {index === currentSlide && (
                  <motion.span
                    className="absolute inset-0 bg-white rounded-full origin-left"
                    style={{ scaleX: progress / 100 }}
                    transition={{ duration: 0.05 }}
                  />
                )}
                
                {index < currentSlide && (
                  <span className="absolute inset-0 bg-white rounded-full" />
                )}
              </button>
            ))}
          </div>

          {/* Pause/Play Button */}
          <motion.button
            onClick={togglePause}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="w-7 h-7 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white/70 hover:bg-white/20 hover:text-white transition-colors duration-300"
            aria-label={isPaused ? 'Reproduzir' : 'Pausar'}
          >
            {isPaused ? (
              <Play className="w-3 h-3 ml-0.5" />
            ) : (
              <Pause className="w-3 h-3" />
            )}
          </motion.button>
        </div>

        {/* Scroll Indicator - Very Subtle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 2 }}
          className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-5 h-8 rounded-full border border-white/30 flex justify-center pt-1.5"
          >
            <motion.div
              animate={{ opacity: [0.4, 0.8, 0.4], y: [0, 4, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-0.5 h-1.5 rounded-full bg-white/50"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Action Bar - Below Hero */}
      <section className="relative bg-background border-b border-border/50">
        <div className="container-wide section-padding py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-muted-foreground text-sm sm:text-base text-center sm:text-left">
              Descubra as soluções financeiras que simplificam o seu dia-a-dia
            </p>
            <div className="flex items-center gap-3">
              <Button 
                variant="institutional" 
                size="lg"
                className="group"
              >
                Abrir Conta
                <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
              <Button 
                variant="institutionalOutline" 
                size="lg"
              >
                Fale Connosco
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
