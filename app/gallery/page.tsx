'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import { cn } from '@/lib/utils';

const galleryImages = [
  { id: '1', src: '/menu-img/kabuli-pulao.jpg', category: 'food', alt: 'Kabuli Pulao' },
  { id: '2', src: '/menu-img/interior1.jpg', category: 'restaurant', alt: 'Restaurant Interior' },
  { id: '3', src: '/menu-img/chapli-kabab1.jpg', category: 'food', alt: 'Chapli Kabab' },
  { id: '4', src: '/menu-img/dining-area1.jpg', category: 'restaurant', alt: 'Dining Area' },
  { id: '5', src: '/menu-img/mixed-grill.jpg', category: 'food', alt: 'Mixed Grill' },
  { id: '6', src: '/menu-img/chicken-tikka1.jpg', category: 'kitchen', alt: 'Chef Cooking' },
  { id: '7', src: '/menu-img/mantu1.jpg', category: 'food', alt: 'Mantu' },
  { id: '8', src: '/menu-img/ambiance1.jpg', category: 'restaurant', alt: 'Ambiance' },
  { id: '9', src: '/menu-img/shorwa1.jpg', category: 'food', alt: 'Desserts' },
  { id: '10', src: '/menu-img/seekh-kabab.jpg', category: 'kitchen', alt: 'Food Preparation' },
  { id: '11', src: '/menu-img/green-tea1.jpg', category: 'food', alt: 'Traditional Tea' },
  { id: '12', src: '/menu-img/private-dining1.jpg', category: 'restaurant', alt: 'Private Dining' },
];

const categories = ['all', 'food', 'restaurant', 'kitchen'];

export default function GalleryPage() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const filteredImages = activeCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  const handlePrev = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? filteredImages.length - 1 : selectedImage - 1);
    }
  };

  const handleNext = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === filteredImages.length - 1 ? 0 : selectedImage + 1);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero Banner */}
      <section className="relative py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent" />
        
        <div className="container mx-auto px-4 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <span className="w-12 h-[2px] bg-primary" />
              <span className="text-primary text-sm font-medium tracking-widest uppercase">
                {t.gallery.subtitle}
              </span>
              <span className="w-12 h-[2px] bg-primary" />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-6">
              {t.gallery.title}
            </h1>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 lg:px-8">
        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                'px-6 py-2.5 rounded-full text-sm font-medium transition-all capitalize',
                activeCategory === category
                  ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20'
                  : 'bg-secondary/50 text-foreground hover:bg-secondary'
              )}
            >
              {category === 'all' ? 'All' : category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div 
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
                className={cn(
                  'relative overflow-hidden rounded-xl cursor-pointer group',
                  index % 5 === 0 ? 'row-span-2' : '',
                  index % 7 === 0 ? 'col-span-2' : ''
                )}
                onClick={() => setSelectedImage(index)}
              >
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${image.src})` }}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="px-4 py-2 rounded-full bg-white/90 text-black text-sm font-medium">
                    View
                  </span>
                </div>
                {/* Aspect ratio placeholder */}
                <div className={cn(
                  index % 5 === 0 ? 'aspect-[3/4]' : 'aspect-square'
                )} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            onClick={() => setSelectedImage(null)}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); handlePrev(); }}
              className="absolute left-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); handleNext(); }}
              className="absolute right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>

            <motion.div
              key={selectedImage}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="max-w-5xl max-h-[80vh] mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div 
                className="w-full h-full bg-cover bg-center rounded-lg"
                style={{ 
                  backgroundImage: `url(${filteredImages[selectedImage].src})`,
                  minWidth: '60vw',
                  minHeight: '60vh',
                }}
              />
              <p className="text-center text-white/80 mt-4">
                {filteredImages[selectedImage].alt}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
