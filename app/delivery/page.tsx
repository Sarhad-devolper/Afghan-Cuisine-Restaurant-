'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { MessageCircle, Clock, Truck, MapPin, Phone, CreditCard, Gift, QrCode } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import { cn } from '@/lib/utils';

const deliveryFeatures = [
  {
    icon: Clock,
    title: { en: 'Fast Delivery', fa: 'تحویل سریع', ps: 'ګړندی لېږدول' },
    description: { en: '30-45 minutes delivery time', fa: '۳۰-۴۵ دقیقه زمان تحویل', ps: '۳۰-۴۵ دقیقې لېږدول' },
  },
  {
    icon: Truck,
    title: { en: 'Free Delivery', fa: 'ارسال رایگان', ps: 'وړیا لېږدول' },
    description: { en: 'On orders over $50', fa: 'برای سفارش‌های بالای ۵۰ دلار', ps: 'د $۵۰ څخه پورته غوښتنو لپاره' },
  },
  {
    icon: MapPin,
    title: { en: 'Wide Coverage', fa: 'پوشش گسترده', ps: 'پراخه پوښښ' },
    description: { en: '10 mile delivery radius', fa: 'شعاع تحویل ۱۰ مایلی', ps: '۱۰ مایل د لېږدولو ساحه' },
  },
  {
    icon: CreditCard,
    title: { en: 'Easy Payment', fa: 'پرداخت آسان', ps: 'اسانه تادیه' },
    description: { en: 'Cash & Card accepted', fa: 'نقد و کارت پذیرفته می‌شود', ps: 'نغدي او کارت منل کیږي' },
  },
];

const steps = [
  {
    number: '01',
    title: { en: 'Browse Menu', fa: 'مشاهده منو', ps: 'مینو وګورئ' },
    description: { en: 'Explore our delicious Afghan dishes', fa: 'غذاهای لذیذ افغانی ما را کاوش کنید', ps: 'زموږ خوندور افغاني خواړه وګورئ' },
  },
  {
    number: '02',
    title: { en: 'Place Order', fa: 'ثبت سفارش', ps: 'غوښتنه ورکړئ' },
    description: { en: 'Order via WhatsApp or call us', fa: 'از طریق واتساپ یا تماس سفارش دهید', ps: 'له واټساپ یا زنګ له لارې غوښتنه وکړئ' },
  },
  {
    number: '03',
    title: { en: 'Quick Delivery', fa: 'تحویل سریع', ps: 'ګړندی لېږدول' },
    description: { en: 'Hot and fresh to your door', fa: 'داغ و تازه تا درب منزل', ps: 'ستاسو دروازې ته ګرم او تازه' },
  },
];

export default function DeliveryPage() {
  const { language, t, dir } = useLanguage();

  const handleWhatsAppOrder = () => {
    const message = encodeURIComponent('Hello! This is Hasib — a web developer focused on creating modern, responsive, and high-quality websites that help businesses grow online. How can I help you today?');
    window.open(`https://wa.me/923077910283?text=${message}`, '_blank');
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
                {t.delivery.subtitle}
              </span>
              <span className="w-12 h-[2px] bg-primary" />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-6">
              {t.delivery.title}
            </h1>
            <p className="text-muted-foreground text-lg mb-8">
              Order your favorite Afghan dishes and enjoy them in the comfort of your home
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={handleWhatsAppOrder}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#25D366] text-white font-semibold hover:bg-[#20BD5C] transition-all shadow-lg shadow-[#25D366]/30"
              >
                <MessageCircle className="w-5 h-5" />
                {t.delivery.orderVia}
              </button>
              <a
                href="tel:+923077910283"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full border-2 border-primary text-primary font-semibold hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <Phone className="w-5 h-5" />
                {t.common.callUs}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 lg:px-8">
        {/* Features Grid */}
        <section className="mb-24">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {deliveryFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all text-center group"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {feature.title[language]}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description[language]}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* How it Works */}
        <section className="mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground">
              Order in 3 easy steps
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className="relative text-center"
              >
                <div className="relative z-10">
                  <span className="text-6xl font-serif font-bold text-primary/20">
                    {step.number}
                  </span>
                  <h3 className="text-xl font-semibold text-foreground mt-4 mb-2">
                    {step.title[language]}
                  </h3>
                  <p className="text-muted-foreground">
                    {step.description[language]}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-[2px] bg-gradient-to-r from-primary/30 to-transparent" />
                )}
              </motion.div>
            ))}
          </div>
        </section>

        {/* Delivery Info Cards */}
        <section className="grid lg:grid-cols-2 gap-8 mb-24">
          {/* Delivery Times */}
          <motion.div
            initial={{ opacity: 0, x: dir === 'rtl' ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-2xl bg-card border border-border"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Delivery Hours</h3>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-border">
                <span className="text-muted-foreground">{t.contact.weekdays}</span>
                <span className="font-medium text-foreground">11:00 - 22:00</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-border">
                <span className="text-muted-foreground">{t.contact.weekends}</span>
                <span className="font-medium text-foreground">12:00 - 23:00</span>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="text-muted-foreground">Estimated Time</span>
                <span className="font-medium text-primary">30-45 {t.delivery.minutes}</span>
              </div>
            </div>
          </motion.div>

          {/* Pricing Info */}
          <motion.div
            initial={{ opacity: 0, x: dir === 'rtl' ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-2xl bg-card border border-border"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Gift className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Pricing & Offers</h3>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-border">
                <span className="text-muted-foreground">{t.delivery.minimumOrder}</span>
                <span className="font-medium text-foreground">$20</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-border">
                <span className="text-muted-foreground">{t.delivery.deliveryFee}</span>
                <span className="font-medium text-foreground">$5</span>
              </div>
              <div className="py-3 px-4 rounded-lg bg-primary/10 border border-primary/20">
                <p className="text-sm text-primary font-medium">
                  {t.delivery.freeDelivery} $50!
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* QR Code Section */}
        <section className="mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 lg:p-12 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 text-center"
          >
            <div className="max-w-2xl mx-auto">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/20 flex items-center justify-center">
                <QrCode className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-foreground mb-4">
                Scan to View Our Menu
              </h2>
              <p className="text-muted-foreground mb-8">
                Use your phone camera to scan and browse our complete menu
              </p>
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all"
              >
                View Full Menu
              </Link>
            </div>
          </motion.div>
        </section>

        {/* Bottom CTA */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-foreground mb-4">
              Ready to Order?
            </h2>
            <p className="text-muted-foreground mb-8">
              Contact us now and enjoy authentic Afghan cuisine at home
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={handleWhatsAppOrder}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#25D366] text-white font-semibold hover:bg-[#20BD5C] transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Order
              </button>
              <a
                href="tel:+1234567890"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all"
              >
                <Phone className="w-5 h-5" />
                +92 (307) 791-0283
              </a>
            </div>
          </motion.div>
        </section>
      </div>
    </div>
  );
}
