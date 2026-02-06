import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface PageHeroProps {
  title: string;
  subtitle?: string;
  description?: string;
  icon?: LucideIcon;
}

export function PageHero({ title, subtitle, description, icon: Icon }: PageHeroProps) {
  return (
    <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-20 bg-gradient-hero text-primary-foreground overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative section-padding">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            {subtitle && (
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-foreground/10 text-sm font-medium mb-4">
                {Icon && <Icon className="w-4 h-4" />}
                {subtitle}
              </span>
            )}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              {title}
            </h1>
            {description && (
              <p className="text-lg text-primary-foreground/80 leading-relaxed max-w-2xl">
                {description}
              </p>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
