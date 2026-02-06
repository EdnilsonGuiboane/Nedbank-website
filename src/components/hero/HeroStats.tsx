import { motion } from 'framer-motion';

const stats = [
  { value: '25+', label: 'Anos em Moçambique' },
  { value: '500K+', label: 'Clientes activos' },
  { value: '40+', label: 'Agências nacionais' },
];

export function HeroStats() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="flex items-center gap-8 lg:gap-12"
    >
      {stats.map((stat, index) => (
        <div key={index} className="text-center lg:text-left">
          <div className="text-2xl lg:text-3xl font-bold text-primary tracking-tight">
            {stat.value}
          </div>
          <div className="text-xs lg:text-sm text-muted-foreground mt-1">
            {stat.label}
          </div>
        </div>
      ))}
    </motion.div>
  );
}
