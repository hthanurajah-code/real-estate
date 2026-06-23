import React from 'react';
import { motion } from 'motion/react';
import { Award, Building2, Users, Trophy } from 'lucide-react';

interface StatItem {
  id: number;
  value: string;
  label: string;
  sublabel: string;
  icon: React.ComponentType<{ className?: string }>;
}

const STATS: StatItem[] = [
  {
    id: 1,
    value: '15+',
    label: 'Years of Experience',
    sublabel: 'Established in 2011',
    icon: Award,
  },
  {
    id: 2,
    value: '320+',
    label: 'Projects Completed',
    sublabel: 'Global luxury portfolios',
    icon: Building2,
  },
  {
    id: 3,
    value: '98%',
    label: 'Client Satisfaction',
    sublabel: 'Bespoke high-end reviews',
    icon: Users,
  },
  {
    id: 4,
    value: '25+',
    label: 'Industry Awards',
    sublabel: 'Excellence in design',
    icon: Trophy,
  },
];

export default function StatsBar() {
  return (
    <div 
      id="stats-bar-container"
      className="w-full bg-white border border-art-border p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-art-border shadow-xs"
    >
      {STATS.map((stat, idx) => {
        const IconComponent = stat.icon;
        return (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            whileHover={{ scale: 1.02 }}
            className={`flex items-center gap-4 pt-4 sm:pt-0 ${idx > 0 ? 'sm:pl-6 lg:pl-8' : ''}`}
          >
            <div className="p-3 bg-art-gray/80 rounded-xs border border-art-border flex items-center justify-center text-art-accent shadow-xs shrink-0">
              <IconComponent className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-baseline gap-1">
                <span className="text-2xl sm:text-3xl font-serif italic font-medium text-stone-900 tracking-tight">
                  {stat.value}
                </span>
              </div>
              <span className="text-[11px] font-bold text-stone-800 tracking-wider uppercase font-sans">
                {stat.label}
              </span>
              <span className="text-[10px] text-stone-400 font-medium tracking-wide">
                {stat.sublabel}
              </span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
