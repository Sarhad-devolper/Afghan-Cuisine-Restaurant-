'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import { cn } from '@/lib/utils';

interface Review {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  text: {
    en: string;
    fa: string;
    ps: string;
  };
  date: string;
}

const reviews: Review[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    avatar: '/images/avatar-1.jpg',
    rating: 5,
    text: {
      en: 'The most authentic Afghan food I have ever tasted outside of Kabul. The Kabuli Pulao is absolutely divine!',
      fa: 'اصیل‌ترین غذای افغانی که خارج از کابل خورده‌ام. قابلی پلو واقعاً بی‌نظیر است!',
      ps: 'تر ټولو اصلي افغاني خواړه چې ما د کابل څخه بهر خوړلي دي. کابلي پلو واقعیا بې ساري دی!',
    },
    date: '2024-01-15',
  },
  {
    id: '2',
    name: 'Ahmad Rahimi',
    avatar: '/images/avatar-2.jpg',
    rating: 5,
    text: {
      en: 'Incredible atmosphere and the service is impeccable. The Mantu reminded me of my grandmother cooking.',
      fa: 'فضای باورنکردنی و خدمات بی‌نقص. منتو من را به یاد پخت مادربزرگم انداخت.',
      ps: 'د باور وړ نه فضا او خدمات بې عیبه دي. منتو ما ته زما د انا پخلی یاد کړ.',
    },
    date: '2024-01-10',
  },
  {
    id: '3',
    name: 'Michael Chen',
    avatar: '/images/avatar-3.jpg',
    rating: 5,
    text: {
      en: 'A hidden gem! The chapli kabab and doogh combination is the perfect meal. Will definitely come back.',
      fa: 'یک جواهر پنهان! ترکیب کباب چپلی و دوغ یک وعده غذایی کامل است. قطعاً برمی‌گردم.',
      ps: 'یو پټ جواهر! د چپلي کباب او دوغ ترکیب یو بشپړ خواړه دي. قطعاً به بیرته راشم.',
    },
    date: '2024-01-05',
  },
  {
    id: '4',
    name: 'Fatima Ahmadi',
    avatar: '/images/avatar-4.jpg',
    rating: 5,
    text: {
      en: 'The best Afghan restaurant in the city. Fresh ingredients, generous portions, and warm hospitality.',
      fa: 'بهترین رستوران افغانی در شهر. مواد تازه، پرس سخاوتمندانه و مهمان‌نوازی گرم.',
      ps: 'په ښار کې تر ټولو غوره افغاني رستورانت. تازه مواد، سخاوتمندانه برخې، او ګرمه میلمه پالنه.',
    },
    date: '2024-01-01',
  },
];

function ReviewCard({ review, index }: { review: Review; index: number }) {
  const { language, dir } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="relative bg-card p-6 lg:p-8 rounded-2xl border border-border/50 hover:border-primary/30 transition-all group"
    >
      {/* Quote icon */}
      <div className={cn(
        'absolute -top-4 w-8 h-8 rounded-full bg-primary flex items-center justify-center',
        dir === 'rtl' ? 'right-6' : 'left-6'
      )}>
        <Quote className="w-4 h-4 text-primary-foreground" />
      </div>

      {/* Rating */}
      <div className="flex items-center gap-1 mb-4 pt-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={cn(
              'w-4 h-4',
              i < review.rating ? 'text-primary fill-primary' : 'text-muted-foreground'
            )}
          />
        ))}
      </div>

      {/* Review text */}
      <p className="text-foreground/90 text-base leading-relaxed mb-6">
        {review.text[language]}
      </p>

      {/* Author */}
      <div className="flex items-center gap-4">
        <div 
          className="w-12 h-12 rounded-full bg-cover bg-center border-2 border-primary/20"
          style={{ backgroundImage: `url(${review.avatar})` }}
        />
        <div>
          <p className="font-semibold text-foreground">{review.name}</p>
          <p className="text-sm text-muted-foreground">
            {new Date(review.date).toLocaleDateString(language === 'en' ? 'en-US' : language === 'fa' ? 'fa-IR' : 'ps-AF', {
              year: 'numeric',
              month: 'long',
            })}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function ReviewsSection() {
  const { t } = useLanguage();

  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
        <div className="absolute top-1/2 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -translate-y-1/2" />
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
                {t.reviews.subtitle}
              </span>
              <span className="w-12 h-[2px] bg-primary" />
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground">
              {t.reviews.title}
            </h2>
          </motion.div>
        </div>

        {/* Reviews Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {reviews.map((review, index) => (
            <ReviewCard key={review.id} review={review} index={index} />
          ))}
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-8 mt-16 pt-8 border-t border-border"
        >
          <div className="flex items-center gap-3">
            <div className="flex items-center">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-5 h-5 text-primary fill-primary" />
              ))}
            </div>
            <span className="text-foreground font-semibold">4.9/5</span>
            <span className="text-muted-foreground text-sm">on Google</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-5 h-5 text-primary fill-primary" />
              ))}
            </div>
            <span className="text-foreground font-semibold">4.8/5</span>
            <span className="text-muted-foreground text-sm">on TripAdvisor</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
