'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Flame, Leaf, Star } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import { menuItems, MenuItem } from '@/lib/menu-data';
import { cn } from '@/lib/utils';

function FoodCard({ item, index }: { item: MenuItem; index: number }) {
  const { language, t, dir } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group relative bg-card rounded-2xl overflow-hidden border border-border/50 hover:border-primary/30 transition-all duration-500"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
          style={{ backgroundImage: `url(${item.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
        
        {/* Badges */}
        <div className={cn('absolute top-4 flex gap-2', dir === 'rtl' ? 'right-4' : 'left-4')}>
          {item.isPopular && (
            <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-primary/90 text-primary-foreground text-xs font-medium">
              <Star className="w-3 h-3" />
              {t.menu.popular}
            </span>
          )}
          {item.isSpicy && (
            <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-accent/90 text-accent-foreground text-xs font-medium">
              <Flame className="w-3 h-3" />
              {t.menu.spicy}
            </span>
          )}
          {item.isVegetarian && (
            <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-green-600/90 text-white text-xs font-medium">
              <Leaf className="w-3 h-3" />
              {t.menu.vegetarian}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-serif font-semibold text-foreground group-hover:text-primary transition-colors">
            {item.name[language]}
          </h3>
          <span className="text-lg font-bold text-primary whitespace-nowrap">
            ${item.price}
          </span>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {item.description[language]}
        </p>
        <button className="flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all">
          {t.menu.addToOrder}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}

export function FeaturedSection() {
  const { t, dir } = useLanguage();
  const featuredItems = menuItems.filter(item => item.isPopular).slice(0, 6);

  return (
    <section className="py-24 lg:py-32 bg-secondary/30 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0L60 30L30 60L0 30z' fill='%23d4af37' fill-opacity='0.4'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px'
        }} />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="flex items-center justify-center gap-3">
              <span className="w-12 h-[2px] bg-primary" />
              <span className="text-primary text-sm font-medium tracking-widest uppercase">
                {t.featured.subtitle}
              </span>
              <span className="w-12 h-[2px] bg-primary" />
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground">
              {t.featured.title}
            </h2>
          </motion.div>
        </div>

        {/* Food Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featuredItems.map((item, index) => (
            <FoodCard key={item.id} item={item} index={index} />
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link
            href="/menu"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full border-2 border-primary text-primary font-semibold hover:bg-primary hover:text-primary-foreground transition-all"
          >
            {t.menu.viewAll}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
