'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Flame, Leaf, Star, ArrowRight, Filter } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import { menuItems, categories, MenuItem } from '@/lib/menu-data';
import { cn } from '@/lib/utils';

function MenuCard({ item, index }: { item: MenuItem; index: number }) {
  const { language, t, dir } = useLanguage();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className="group relative bg-card rounded-2xl overflow-hidden border border-border/50 hover:border-primary/30 transition-all duration-500"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
          style={{ backgroundImage: `url(${item.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
        
        {/* Badges */}
        <div className={cn('absolute top-4 flex flex-wrap gap-2', dir === 'rtl' ? 'right-4' : 'left-4')}>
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

        {/* Price overlay */}
        <div className={cn('absolute bottom-4', dir === 'rtl' ? 'left-4' : 'right-4')}>
          <span className="px-4 py-2 rounded-full bg-background/90 backdrop-blur text-lg font-bold text-primary">
            ${item.price}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-3">
        <h3 className="text-lg font-serif font-semibold text-foreground group-hover:text-primary transition-colors">
          {item.name[language]}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {item.description[language]}
        </p>
        <button className="flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all pt-2">
          {t.menu.addToOrder}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}

export default function MenuPage() {
  const { language, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    popular: false,
    spicy: false,
    vegetarian: false,
  });

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      // Category filter
      if (activeCategory !== 'all' && item.category !== activeCategory) {
        return false;
      }

      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const nameMatch = item.name[language].toLowerCase().includes(query);
        const descMatch = item.description[language].toLowerCase().includes(query);
        if (!nameMatch && !descMatch) return false;
      }

      // Additional filters
      if (filters.popular && !item.isPopular) return false;
      if (filters.spicy && !item.isSpicy) return false;
      if (filters.vegetarian && !item.isVegetarian) return false;

      return true;
    });
  }, [activeCategory, searchQuery, filters, language]);

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero Banner */}
      <section className="relative h-[70vh] overflow-hidden">

        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/menu-hero2.jpg')",
          }}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60" />

        {/* Optional Pattern Overlay */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0L60 30L30 60L0 30z' fill='%23d4af37' fill-opacity='0.4'/%3E%3C/svg%3E")`,
              backgroundSize: '60px 60px',
            }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 flex h-full items-center justify-center">
          <div className="text-center max-w-3xl mx-auto px-4">

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex items-center justify-center gap-3 mb-6">
                <span className="w-12 h-[2px] bg-primary" />

                <span className="text-primary text-sm font-medium tracking-widest uppercase">
                  {t.menu.subtitle}
                </span>

                <span className="w-12 h-[2px] bg-primary" />
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-serif font-bold text-white mb-6">
                {t.menu.title}
              </h1>

              <p className="text-lg text-white/90 max-w-2xl mx-auto">
                Authentic Afghan & Persian cuisine crafted with tradition and luxury flavors.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 lg:px-8">
        {/* Search and Filter Bar */}
        <div className="bg-background/95 backdrop-blur-md py-4 mb-8 -mx-4 px-4 lg:-mx-8 lg:px-8 border-b border-border/50">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            {/* Search */}
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search menu..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-full bg-secondary/50 border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-foreground placeholder:text-muted-foreground"
              />
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={cn(
                'flex items-center gap-2 px-4 py-3 rounded-full border transition-all',
                showFilters 
                  ? 'border-primary bg-primary/10 text-primary' 
                  : 'border-border hover:border-primary/50'
              )}
            >
              <Filter className="w-4 h-4" />
              <span className="text-sm font-medium">Filters</span>
            </button>
          </div>

          {/* Filter Options */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="flex flex-wrap gap-3 pt-4">
                  <button
                    onClick={() => setFilters(f => ({ ...f, popular: !f.popular }))}
                    className={cn(
                      'flex items-center gap-2 px-4 py-2 rounded-full border text-sm transition-all',
                      filters.popular
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border hover:border-primary/50'
                    )}
                  >
                    <Star className="w-4 h-4" />
                    {t.menu.popular}
                  </button>
                  <button
                    onClick={() => setFilters(f => ({ ...f, spicy: !f.spicy }))}
                    className={cn(
                      'flex items-center gap-2 px-4 py-2 rounded-full border text-sm transition-all',
                      filters.spicy
                        ? 'border-accent bg-accent text-accent-foreground'
                        : 'border-border hover:border-accent/50'
                    )}
                  >
                    <Flame className="w-4 h-4" />
                    {t.menu.spicy}
                  </button>
                  <button
                    onClick={() => setFilters(f => ({ ...f, vegetarian: !f.vegetarian }))}
                    className={cn(
                      'flex items-center gap-2 px-4 py-2 rounded-full border text-sm transition-all',
                      filters.vegetarian
                        ? 'border-green-600 bg-green-600 text-white'
                        : 'border-border hover:border-green-600/50'
                    )}
                  >
                    <Leaf className="w-4 h-4" />
                    {t.menu.vegetarian}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                'px-5 py-2.5 rounded-full text-sm font-medium transition-all',
                activeCategory === category.id
                  ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20'
                  : 'bg-secondary/50 text-foreground hover:bg-secondary'
              )}
            >
              {t.menuCategories[category.label as keyof typeof t.menuCategories]}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <motion.div 
          layout 
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <MenuCard key={item.id} item={item} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-muted-foreground text-lg">No items found matching your criteria.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
                setFilters({ popular: false, spicy: false, vegetarian: false });
              }}
              className="mt-4 text-primary hover:underline"
            >
              Clear all filters
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
