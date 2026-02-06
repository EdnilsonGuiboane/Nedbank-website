import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BankingCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href?: string;
  variant?: 'default' | 'primary' | 'glass';
  delay?: number;
}

export function BankingCard({
  title,
  description,
  icon: Icon,
  href = '#',
  variant = 'default',
  delay = 0,
}: BankingCardProps) {
  const variants = {
    default: 'bg-card border border-border hover:border-primary/20',
    primary: 'bg-primary text-primary-foreground',
    glass: 'bg-background/60 backdrop-blur-sm border border-border/50',
  };

  return (
    <motion.a
      href={href}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.19, 1, 0.22, 1] }}
      className={cn(
        'group relative block rounded-2xl p-6 transition-all duration-500',
        'hover:shadow-card-hover hover:-translate-y-1',
        variants[variant]
      )}
    >
      {/* Icon container */}
      <div
        className={cn(
          'mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300',
          variant === 'primary'
            ? 'bg-primary-foreground/10'
            : 'bg-primary/5 group-hover:bg-primary/10'
        )}
      >
        <Icon
          className={cn(
            'h-6 w-6 transition-transform duration-300 group-hover:scale-110',
            variant === 'primary' ? 'text-primary-foreground' : 'text-primary'
          )}
        />
      </div>

      {/* Content */}
      <h3
        className={cn(
          'mb-2 text-lg font-semibold tracking-tight',
          variant === 'primary' ? 'text-primary-foreground' : 'text-foreground'
        )}
      >
        {title}
      </h3>
      <p
        className={cn(
          'text-sm leading-relaxed',
          variant === 'primary'
            ? 'text-primary-foreground/80'
            : 'text-muted-foreground'
        )}
      >
        {description}
      </p>

      {/* Hover arrow indicator */}
      <div
        className={cn(
          'absolute bottom-6 right-6 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 -translate-x-2',
          variant === 'primary' ? 'text-primary-foreground' : 'text-primary'
        )}
      >
        <svg
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M17 8l4 4m0 0l-4 4m4-4H3"
          />
        </svg>
      </div>
    </motion.a>
  );
}
