'use client';

import { motion } from 'framer-motion';
import { Star, Quote, ThumbsUp, MessageCircle, Award, TrendingUp } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { useState } from 'react';

interface Review {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  text: { en: string; fa: string; ps: string };
  date: string;
  platform: string;
  verified: boolean;
}

const allReviews: Review[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    avatar: '/images/avatar-1.jpg',
    rating: 5,
    text: {
      en: 'The most authentic Afghan food I have ever tasted outside of Kabul. The Kabuli Pulao is absolutely divine! The atmosphere transports you to a traditional Afghan home with warm hospitality.',
      fa: 'اصیل‌ترین غذای افغانی که خارج از کابل خورده‌ام. قابلی پلو واقعاً بی‌نظیر است! فضا شما را به یک خانه سنتی افغان با مهمان‌نوازی گرم می‌برد.',
      ps: 'تر ټولو اصلي افغاني خواړه چې ما د کابل څخه بهر خوړلي دي. کابلي پلو واقعیا بې ساري دی! فضا تاسو د ګرمې میلمه پالنې سره دودیز افغاني کور ته وړي.',
    },
    date: '2024-01-15',
    platform: 'Google',
    verified: true,
  },
  {
    id: '2',
    name: 'Ahmad Rahimi',
    avatar: '/images/avatar-2.jpg',
    rating: 5,
    text: {
      en: 'Incredible atmosphere and the service is impeccable. The Mantu reminded me of my grandmother cooking. Every dish brings back memories of home. Truly a gem in the city.',
      fa: 'فضای باورنکردنی و خدمات بی‌نقص. منتو من را به یاد پخت مادربزرگم انداخت. هر غذا خاطرات خانه را زنده می‌کند. واقعاً جواهری در شهر.',
      ps: 'د باور وړ نه فضا او خدمات بې عیبه دي. منتو ما ته زما د انا پخلی یاد کړ. هر خواړه د کور یادونه راوړي. واقعیا په ښار کې یو جواهر.',
    },
    date: '2024-01-10',
    platform: 'TripAdvisor',
    verified: true,
  },
  {
    id: '3',
    name: 'Michael Chen',
    avatar: '/images/avatar-3.jpg',
    rating: 5,
    text: {
      en: 'A hidden gem! The chapli kabab and doogh combination is the perfect meal. Will definitely come back. The staff was incredibly friendly and the portions are generous.',
      fa: 'یک جواهر پنهان! ترکیب کباب چپلی و دوغ یک وعده غذایی کامل است. قطعاً برمی‌گردم. کارکنان فوق‌العاده صمیمی بودند و پرس‌ها سخاوتمندانه.',
      ps: 'یو پټ جواهر! د چپلي کباب او دوغ ترکیب یو بشپړ خواړه دي. قطعاً به بیرته راشم. کارمندان خورا صمیمي وو او برخې سخاوتمندانه دي.',
    },
    date: '2024-01-05',
    platform: 'Google',
    verified: true,
  },
  {
    id: '4',
    name: 'Fatima Ahmadi',
    avatar: '/images/avatar-4.jpg',
    rating: 5,
    text: {
      en: 'The best Afghan restaurant in the city. Fresh ingredients, generous portions, and warm hospitality. The lamb chops are cooked to perfection.',
      fa: 'بهترین رستوران افغانی در شهر. مواد تازه، پرس سخاوتمندانه و مهمان‌نوازی گرم. راسته بره کاملاً عالی پخته شده.',
      ps: 'په ښار کې تر ټولو غوره افغاني رستورانت. تازه مواد، سخاوتمندانه برخې، او ګرمه میلمه پالنه. د وري پوستکۍ په بشپړ ډول پخې شوي.',
    },
    date: '2024-01-01',
    platform: 'Yelp',
    verified: true,
  },
  {
    id: '5',
    name: 'David Williams',
    avatar: '/images/avatar-5.jpg',
    rating: 5,
    text: {
      en: 'My first time trying Afghan cuisine and I am completely hooked. The flavors are unique and memorable. The tandoori bread fresh from the oven is incredible.',
      fa: 'اولین بار بود که غذای افغانی امتحان کردم و کاملاً عاشق شدم. طعم‌ها منحصر به فرد و به یاد ماندنی هستند. نان تندوری تازه از تنور فوق‌العاده است.',
      ps: 'دا زما لومړی ځل وو چې افغاني خواړه مې خوړل او زه په بشپړ ډول مین شوم. خوندونه ځانګړي او یادګارونکي دي. له تندور څخه تازه تندوري ډوډۍ حیرانونکې ده.',
    },
    date: '2023-12-28',
    platform: 'Google',
    verified: true,
  },
  {
    id: '6',
    name: 'Layla Hassan',
    avatar: '/images/avatar-6.jpg',
    rating: 5,
    text: {
      en: 'We celebrated our anniversary here and it was perfect. The private dining area is beautifully decorated. The Qabili Palau with lamb shank melts in your mouth.',
      fa: 'سالگرد ازدواجمان را اینجا جشن گرفتیم و عالی بود. فضای غذاخوری خصوصی زیبا تزئین شده. قابلی پلو با ماهیچه در دهان آب می‌شود.',
      ps: 'موږ دلته خپله کلیزه ولمانځله او بشپړه وه. خصوصي خواړو ساحه په ښکلي ډول سجول شوې ده. قابلي پلو د وري ماهیچې سره په خوله کې ویلي کیږي.',
    },
    date: '2023-12-20',
    platform: 'TripAdvisor',
    verified: true,
  },
  {
    id: '7',
    name: 'Omar Nazari',
    avatar: '/images/avatar-7.jpg',
    rating: 5,
    text: {
      en: 'As an Afghan living abroad, finding food that tastes like home is rare. This place nails it. The Aushak and Bolani are exactly like my mother used to make.',
      fa: 'به عنوان یک افغان مقیم خارج، پیدا کردن غذایی با طعم خانه نادر است. این مکان عالی است. آشک و بولانی دقیقاً مثل مادرم درست می‌کرد.',
      ps: 'د بهر هیواد کې د افغان په توګه، د کور خوند خواړه پیدا کول نادر دي. دا ځای یې ترسره کوي. آشک او بولاني دقیقاً هغسې دي لکه زما مور یې جوړول.',
    },
    date: '2023-12-15',
    platform: 'Google',
    verified: true,
  },
  {
    id: '8',
    name: 'Emma Thompson',
    avatar: '/images/avatar-8.jpg',
    rating: 5,
    text: {
      en: 'The Firni dessert is heavenly! I have never had such a delicious milk pudding. The presentation is beautiful and the taste is even better. Must try!',
      fa: 'دسر فرنی بهشتی است! هرگز چنین فرنی خوشمزه‌ای نخورده بودم. ارائه زیباست و طعم حتی بهتر. حتماً امتحان کنید!',
      ps: 'د فرني خواږه جنتي ده! ما هیڅکله دومره خوندور شیدو پنیر نه دی خوړلی. تقدیم ښکلی دی او خوند یې حتی ښه دی. باید یې وڅکئ!',
    },
    date: '2023-12-10',
    platform: 'Yelp',
    verified: true,
  },
];

const stats = [
  { value: '4.9', label: { en: 'Google Rating', fa: 'امتیاز گوگل', ps: 'د ګوګل درجه' }, icon: Star },
  { value: '4.8', label: { en: 'TripAdvisor', fa: 'تریپ ادوایزر', ps: 'ټریپ اډوایزر' }, icon: Award },
  { value: '500+', label: { en: 'Reviews', fa: 'نظرات', ps: 'نظرونه' }, icon: MessageCircle },
  { value: '98%', label: { en: 'Recommend', fa: 'توصیه می‌کنند', ps: 'سپارښتنه کوي' }, icon: ThumbsUp },
];

const pageContent = {
  title: { en: 'Customer Reviews', fa: 'نظرات مشتریان', ps: 'د پیرودونکو نظرونه' },
  subtitle: { en: 'What Our Guests Say About Us', fa: 'مهمانان ما چه می‌گویند', ps: 'زموږ میلمانه زموږ په اړه څه وایي' },
  filterAll: { en: 'All Reviews', fa: 'همه نظرات', ps: 'ټول نظرونه' },
  verifiedPurchase: { en: 'Verified Visit', fa: 'بازدید تأیید شده', ps: 'تایید شوې لیدنه' },
  leaveReview: { en: 'Leave a Review', fa: 'نظر بگذارید', ps: 'نظر پریږدئ' },
  shareExperience: {
    en: 'Share your experience with us',
    fa: 'تجربه خود را با ما به اشتراک بگذارید',
    ps: 'خپله تجربه زموږ سره شریکه کړئ',
  },
  writeReview: { en: 'Write a Review', fa: 'نوشتن نظر', ps: 'نظر ولیکئ' },
  yourName: { en: 'Your Name', fa: 'نام شما', ps: 'ستاسو نوم' },
  yourEmail: { en: 'Your Email', fa: 'ایمیل شما', ps: 'ستاسو بریښنالیک' },
  yourRating: { en: 'Your Rating', fa: 'امتیاز شما', ps: 'ستاسو درجه' },
  yourReview: { en: 'Your Review', fa: 'نظر شما', ps: 'ستاسو نظر' },
  submit: { en: 'Submit Review', fa: 'ثبت نظر', ps: 'نظر ولیږئ' },
};

const platforms = ['All', 'Google', 'TripAdvisor', 'Yelp'];

function ReviewCard({ review, index }: { review: Review; index: number }) {
  const { language, dir } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      className="relative bg-card p-6 lg:p-8 rounded-2xl border border-border/50 hover:border-primary/30 transition-all group"
    >
      {/* Quote icon */}
      <div className={cn(
        'absolute -top-4 w-8 h-8 rounded-full bg-primary flex items-center justify-center',
        dir === 'rtl' ? 'right-6' : 'left-6'
      )}>
        <Quote className="w-4 h-4 text-primary-foreground" />
      </div>

      {/* Header */}
      <div className="flex items-start justify-between mb-4 pt-2">
        <div className="flex items-center gap-1">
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
        <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded">
          {review.platform}
        </span>
      </div>

      {/* Review text */}
      <p className="text-foreground/90 text-base leading-relaxed mb-6">
        {review.text[language]}
      </p>

      {/* Author */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-secondary overflow-hidden relative">
            <Image
              src={review.avatar}
              alt={review.name}
              fill
              className="object-cover"
            />
          </div>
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
        {review.verified && (
          <span className="text-xs text-primary flex items-center gap-1">
            <ThumbsUp className="w-3 h-3" />
            {pageContent.verifiedPurchase[language]}
          </span>
        )}
      </div>
    </motion.div>
  );
}

export default function ReviewsPage() {
  const { language, dir } = useLanguage();
  const [selectedPlatform, setSelectedPlatform] = useState('All');
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  const filteredReviews = selectedPlatform === 'All'
    ? allReviews
    : allReviews.filter(r => r.platform === selectedPlatform);

  return (
    <main className="min-h-screen bg-background pt-24">
      {/* Hero Section */}
      <section className="relative py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <span className="w-12 h-[2px] bg-primary" />
              <span className="text-primary text-sm font-medium tracking-widest uppercase">
                {pageContent.title[language]}
              </span>
              <span className="w-12 h-[2px] bg-primary" />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-6 text-balance">
              {pageContent.subtitle[language]}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <div className="flex items-center justify-center gap-2 mb-2">
                  <stat.icon className="w-6 h-6 text-primary fill-primary" />
                  <span className="text-4xl font-serif font-bold text-foreground">{stat.value}</span>
                </div>
                <p className="text-muted-foreground">{stat.label[language]}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {platforms.map((platform) => (
              <button
                key={platform}
                onClick={() => setSelectedPlatform(platform)}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-medium transition-all',
                  selectedPlatform === platform
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-foreground hover:bg-secondary/80'
                )}
              >
                {platform === 'All' ? pageContent.filterAll[language] : platform}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredReviews.map((review, index) => (
              <ReviewCard key={review.id} review={review} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Leave Review Section */}
      <section className="py-16 lg:py-24 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-4">
                {pageContent.leaveReview[language]}
              </h2>
              <p className="text-muted-foreground">
                {pageContent.shareExperience[language]}
              </p>
            </motion.div>

            <motion.form
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-card p-8 rounded-2xl border border-border/50 space-y-6"
            >
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    {pageContent.yourName[language]}
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    {pageContent.yourEmail[language]}
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  {pageContent.yourRating[language]}
                </label>
                <div className="flex items-center gap-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setRating(i + 1)}
                      onMouseEnter={() => setHoverRating(i + 1)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="p-1"
                    >
                      <Star
                        className={cn(
                          'w-8 h-8 transition-colors',
                          i < (hoverRating || rating)
                            ? 'text-primary fill-primary'
                            : 'text-muted-foreground'
                        )}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  {pageContent.yourReview[language]}
                </label>
                <textarea
                  rows={5}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors"
              >
                {pageContent.submit[language]}
              </button>
            </motion.form>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap items-center justify-center gap-8 lg:gap-16"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground">#1 Rated</p>
                <p className="text-sm text-muted-foreground">Afghan Restaurant</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                <Award className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Excellence Award</p>
                <p className="text-sm text-muted-foreground">2024</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground">500+ Reviews</p>
                <p className="text-sm text-muted-foreground">Across Platforms</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
