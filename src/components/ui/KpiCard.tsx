import React, { useEffect, useRef } from 'react';
import { motion, useInView, useSpring, useTransform } from 'motion/react';
import { cn } from '../../lib/utils';
import { cardEntrance } from '../../lib/animations';

interface KpiCardProps {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
}

export function KpiCard({ label, value, prefix = "", suffix = "" }: KpiCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const springValue = useSpring(0, {
    stiffness: 50,
    damping: 20
  });

  useEffect(() => {
    if (isInView) {
      springValue.set(value);
    }
  }, [isInView, value, springValue]);

  const displayValue = useTransform(springValue, (current) => {
    return Math.floor(current).toString();
  });

  return (
    <motion.div
      ref={ref}
      variants={cardEntrance}
      whileHover={{ y: -4, boxShadow: '0 20px 60px rgba(0,0,0,0.06)' }}
      className="glass-panel rounded-2xl p-8 flex flex-col justify-center items-center text-center relative overflow-hidden group"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <span className="text-sm font-medium tracking-widest uppercase text-text-muted mb-4 block">
        {label}
      </span>
      <div className="flex items-baseline gap-1 text-accent-primary">
        <span className="text-3xl font-display">{prefix}</span>
        <motion.span className="text-6xl font-display font-bold tracking-tighter tabular-nums">
          {displayValue}
        </motion.span>
        <span className="text-3xl font-display">{suffix}</span>
      </div>
    </motion.div>
  );
}
