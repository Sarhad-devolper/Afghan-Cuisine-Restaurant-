'use client';

import { motion } from 'framer-motion';
import { Award, Clock, Users, ChefHat } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import { cn } from '@/lib/utils';

const stats = [
  { key: 'experience', value: '25+', icon: Clock },
  { key: 'dishes', value: '150+', icon: ChefHat },
  { key: 'customers', value: '50K+', icon: Users },
  { key: 'chefs', value: '12', icon: Award },
] as const;

export function AboutSection() {
  const { t, dir } = useLanguage();

  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: dir === 'rtl' ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: 'url(/images/about-restaurant.jpg)' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            </div>
            
            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className={cn(
                'absolute -bottom-6 bg-card p-6 rounded-xl shadow-2xl border border-border max-w-xs',
                dir === 'rtl' ? '-left-6' : '-right-6'
              )}
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                  <Award className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <p className="text-3xl font-serif font-bold text-foreground">25+</p>
                  <p className="text-sm text-muted-foreground">{t.about.experience}</p>
                </div>
              </div>
            </motion.div>

            {/* Decorative border */}
            <div className={cn(
              'absolute -z-10 top-8 w-full h-full rounded-2xl border-2 border-primary/20',
              dir === 'rtl' ? '-right-8' : '-left-8'
            )} />
          </motion.div>

          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: dir === 'rtl' ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Section label */}
            <div className="flex items-center gap-3">
              <span className="w-12 h-[2px] bg-primary" />
              <span className="text-primary text-sm font-medium tracking-widest uppercase">
                {t.about.title}
              </span>
            </div>

            {/* Title */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground leading-tight text-balance">
              {t.about.subtitle}
            </h2>

            {/* Description */}
            <p className="text-muted-foreground text-lg leading-relaxed">
              {t.about.description}
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6 pt-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.key}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
                  className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 border border-border/50"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-serif font-bold text-foreground">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">
                      {t.about[stat.key as keyof typeof t.about]}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
