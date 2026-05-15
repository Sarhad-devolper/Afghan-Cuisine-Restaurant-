'use client';

import { motion } from 'framer-motion';
import { Award, Clock, Users, ChefHat, Utensils, Heart, Star, MapPin } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import { cn } from '@/lib/utils';
import Image from 'next/image';

const stats = [
  { key: 'experience', value: '25+', icon: Clock, label: { en: 'Years of Experience', fa: 'سال تجربه', ps: 'کلونه تجربه' } },
  { key: 'dishes', value: '150+', icon: Utensils, label: { en: 'Signature Dishes', fa: 'غذای امضا', ps: 'ځانګړي خواړه' } },
  { key: 'customers', value: '50K+', icon: Users, label: { en: 'Happy Customers', fa: 'مشتری راضی', ps: 'خوشحاله پیرودونکي' } },
  { key: 'awards', value: '15', icon: Award, label: { en: 'Awards Won', fa: 'جوایز برنده شده', ps: 'ګټل شوي جوایز' } },
];

const values = [
  {
    icon: Heart,
    title: { en: 'Passion for Food', fa: 'عشق به غذا', ps: 'د خواړو سره مینه' },
    description: {
      en: 'Every dish is crafted with love and dedication, honoring our Afghan heritage.',
      fa: 'هر غذا با عشق و فداکاری ساخته می‌شود و به میراث افغانی ما احترام می‌گذارد.',
      ps: 'هر خواړه د مینې او وقف سره جوړیږي، زموږ افغاني میراث ته درناوی کوي.',
    },
  },
  {
    icon: Award,
    title: { en: 'Quality Ingredients', fa: 'مواد با کیفیت', ps: 'د کیفیت مواد' },
    description: {
      en: 'We source only the finest, freshest ingredients for an authentic taste.',
      fa: 'ما فقط بهترین و تازه‌ترین مواد را برای طعم اصیل انتخاب می‌کنیم.',
      ps: 'موږ یوازې د اصلي خوند لپاره غوره او تازه مواد اخلو.',
    },
  },
  {
    icon: Users,
    title: { en: 'Warm Hospitality', fa: 'مهمان‌نوازی گرم', ps: 'ګرمه میلمه پالنه' },
    description: {
      en: 'Experience the legendary Afghan hospitality that makes every guest feel like family.',
      fa: 'مهمان‌نوازی افسانه‌ای افغان را تجربه کنید که هر مهمان را مانند خانواده احساس می‌کند.',
      ps: 'افسانوي افغاني میلمه پالنه تجربه کړئ چې هر میلمه د کورنۍ په څیر احساس کوي.',
    },
  },
];

const team = [
  {
    name: { en: 'Chef Karim Ahmad', fa: 'سرآشپز کریم احمد', ps: 'آشپز کریم احمد' },
    role: { en: 'Head Chef', fa: 'سرآشپز', ps: 'مشر آشپز' },
    image: '/images/chef-1.jpg',
    bio: {
      en: '25 years of culinary expertise, trained in traditional Afghan cooking in Kabul.',
      fa: '۲۵ سال تجربه آشپزی، آموزش دیده در پخت سنتی افغان در کابل.',
      ps: '۲۵ کلونه د پخلي تجربه، په کابل کې د دودیز افغاني پخلي روزل شوی.',
    },
  },
  {
    name: { en: 'Fatima Rahimi', fa: 'فاطمه رحیمی', ps: 'فاطمه رحیمي' },
    role: { en: 'Pastry Chef', fa: 'شیرینی‌پز', ps: 'د خواږو آشپز' },
    image: '/images/chef-2.jpg',
    bio: {
      en: 'Specializing in traditional Afghan desserts and pastries for over 15 years.',
      fa: 'متخصص در دسرها و شیرینی‌های سنتی افغان بیش از ۱۵ سال.',
      ps: 'له ۱۵ کلونو راهیسې د دودیزو افغاني خواږو او کلچو کې تخصص لري.',
    },
  },
  {
    name: { en: 'Mohammad Hassan', fa: 'محمد حسن', ps: 'محمد حسن' },
    role: { en: 'Grill Master', fa: 'استاد گریل', ps: 'د ګریل ماهر' },
    image: '/images/chef-3.jpg',
    bio: {
      en: 'Master of the charcoal grill, perfecting kababs for over 20 years.',
      fa: 'استاد گریل زغالی، کمال کباب‌ها بیش از ۲۰ سال.',
      ps: 'د سکارو ګریل ماهر، له ۲۰ کلونو راهیسې کبابونه بشپړوي.',
    },
  },
];

const milestones = [
  { year: '1999', event: { en: 'Restaurant Founded', fa: 'تأسیس رستوران', ps: 'رستورانت تاسیس شو' } },
  { year: '2005', event: { en: 'First Award for Best Afghan Cuisine', fa: 'اولین جایزه بهترین غذای افغانی', ps: 'د غوره افغاني خواړو لومړی جایزه' } },
  { year: '2010', event: { en: 'Expanded to Second Location', fa: 'گسترش به مکان دوم', ps: 'دویم ځای ته پراخ شو' } },
  { year: '2015', event: { en: 'Featured in Top 100 Restaurants', fa: 'در ۱۰۰ رستوران برتر معرفی شد', ps: 'په غوره ۱۰۰ رستورانتونو کې معرفي شو' } },
  { year: '2020', event: { en: 'Launched Online Delivery', fa: 'راه‌اندازی سفارش آنلاین', ps: 'آنلاین لېږدول پیل شو' } },
  { year: '2024', event: { en: '25th Anniversary Celebration', fa: 'جشن ۲۵ سالگی', ps: 'د ۲۵ کلیزې لمانځنه' } },
];

const pageContent = {
  title: { en: 'Our Story', fa: 'داستان ما', ps: 'زموږ کیسه' },
  subtitle: { en: 'A Legacy of Authentic Afghan Cuisine', fa: 'میراث غذای اصیل افغانی', ps: 'د اصلي افغاني خواړو میراث' },
  storyTitle: { en: 'From Kabul to Your Table', fa: 'از کابل تا سفره شما', ps: 'له کابل څخه ستاسو میز ته' },
  storyP1: {
    en: 'Afghan Cuisine was founded in 1999 by the Ahmad family, who brought their cherished family recipes from Kabul to share the rich culinary heritage of Afghanistan with the world. What started as a small family restaurant has grown into a beloved destination for authentic Afghan dining.',
    fa: 'رستوران افغانی در سال ۱۹۹۹ توسط خانواده احمد تأسیس شد که دستورالعمل‌های عزیز خانوادگی خود را از کابل آوردند تا میراث غنی آشپزی افغانستان را با جهان به اشتراک بگذارند. آنچه به عنوان یک رستوران کوچک خانوادگی شروع شد، به یک مقصد محبوب برای غذای اصیل افغانی تبدیل شده است.',
    ps: 'افغاني رستورانت په ۱۹۹۹ کال کې د احمد کورنۍ لخوا تاسیس شو، چې د کابل څخه یې خپل ګرانې کورنۍ ترکیبونه راوړل ترڅو د افغانستان بډایه پخلي میراث له نړۍ سره شریک کړي. هغه څه چې د کوچني کورنۍ رستورانت په توګه پیل شول، اوس د اصلي افغاني خواړو لپاره یو ګران ځای شوی.',
  },
  storyP2: {
    en: 'Our recipes have been passed down through generations, each dish telling a story of our homeland. We take pride in using traditional cooking methods, from slow-cooked stews to freshly baked bread in our tandoor oven, ensuring every bite transports you to the heart of Afghanistan.',
    fa: 'دستورالعمل‌های ما از نسل‌ها به ارث رسیده است، هر غذا داستانی از سرزمین مادری ما را روایت می‌کند. ما به استفاده از روش‌های پخت سنتی افتخار می‌کنیم، از خورش‌های آهسته‌پز گرفته تا نان تازه پخته شده در تنور، تضمین می‌کنیم که هر لقمه شما را به قلب افغانستان می‌برد.',
    ps: 'زموږ ترکیبونه د نسلونو راهیسې راغلي، هر خواړه زموږ د سیمې کیسه بیانوي. موږ د دودیزو پخلي طریقو کارولو باندې افتخار کوو، له ورو پخېدونکو خواړو څخه تر تندور کې تازه پخې ډوډۍ پورې، ډاډ ترلاسه کوو چې هره خوراکه تاسو د افغانستان زړه ته وړي.',
  },
  valuesTitle: { en: 'Our Values', fa: 'ارزش‌های ما', ps: 'زموږ ارزښتونه' },
  teamTitle: { en: 'Meet Our Chefs', fa: 'آشپزان ما را بشناسید', ps: 'زموږ آشپزان وپیژنئ' },
  journeyTitle: { en: 'Our Journey', fa: 'سفر ما', ps: 'زموږ سفر' },
  visitTitle: { en: 'Visit Us Today', fa: 'امروز از ما دیدن کنید', ps: 'نن موږ سره راشئ' },
  visitText: {
    en: 'Experience the warmth of Afghan hospitality and the richness of our cuisine. We look forward to welcoming you.',
    fa: 'گرمای مهمان‌نوازی افغان و غنای غذای ما را تجربه کنید. مشتاق پذیرایی از شما هستیم.',
    ps: 'د افغاني میلمه پالنې تودوخه او زموږ خواړو بډایتوب تجربه کړئ. موږ ستاسو هرکلي ته لیواله یو.',
  },
};

export default function AboutPage() {
  const { language, dir } = useLanguage();

  return (
    <main className="min-h-screen bg-background pt-24">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/about-restaurant.jpg"
            alt="Afghan Cuisine Restaurant"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background" />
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
      <section className="py-16 border-b border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <stat.icon className="w-8 h-8 text-primary" />
                </div>
                <p className="text-4xl font-serif font-bold text-foreground mb-2">{stat.value}</p>
                <p className="text-muted-foreground">{stat.label[language]}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: dir === 'rtl' ? 50 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground">
                {pageContent.storyTitle[language]}
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                {pageContent.storyP1[language]}
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                {pageContent.storyP2[language]}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: dir === 'rtl' ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                <Image
                  src="/images/hero-1.jpg"
                  alt="Afghan cuisine dishes"
                  fill
                  className="object-cover"
                />
              </div>
              <div className={cn(
                'absolute -z-10 top-8 w-full h-full rounded-2xl border-2 border-primary/20',
                dir === 'rtl' ? '-right-8' : '-left-8'
              )} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 lg:py-32 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground">
              {pageContent.valuesTitle[language]}
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-card p-8 rounded-2xl border border-border/50 text-center"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-bold text-foreground mb-4">
                  {value.title[language]}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description[language]}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground">
              {pageContent.teamTitle[language]}
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-card rounded-2xl overflow-hidden border border-border/50 group"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name[language]}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-serif font-bold text-foreground mb-1">
                    {member.name[language]}
                  </h3>
                  <p className="text-primary text-sm font-medium mb-3">
                    {member.role[language]}
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {member.bio[language]}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 lg:py-32 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground">
              {pageContent.journeyTitle[language]}
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className={cn(
                  'relative flex items-center gap-6 pb-8',
                  index !== milestones.length - 1 && 'border-l-2 border-primary/30 ml-4'
                )}
              >
                <div className="absolute left-0 -translate-x-1/2 w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                  <Star className="w-4 h-4 text-primary-foreground" />
                </div>
                <div className={cn('pl-10', dir === 'rtl' && 'pr-10 pl-0')}>
                  <span className="text-primary font-bold text-lg">{milestone.year}</span>
                  <p className="text-foreground font-medium">{milestone.event[language]}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto"
          >
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
              <MapPin className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-4">
              {pageContent.visitTitle[language]}
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              {pageContent.visitText[language]}
            </p>
            <a
              href="/reservations"
              className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-full hover:bg-primary/90 transition-colors"
            >
              {language === 'en' ? 'Reserve a Table' : language === 'fa' ? 'رزرو میز' : 'میز رزرو کړئ'}
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
