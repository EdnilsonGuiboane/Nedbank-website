import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface CampaignBannerProps {
  image: string;
  alt: string;
  className?: string;
  rounded?: boolean;
}

export function CampaignBanner({ image, alt, className = '', rounded = true }: CampaignBannerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className={`overflow-hidden ${className}`}
    >
      <img
        src={image}
        alt={alt}
        className={`w-full h-auto object-contain ${rounded ? 'rounded-2xl' : ''}`}
        loading="lazy"
      />
    </motion.div>
  );
}
