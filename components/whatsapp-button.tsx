'use client';

import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';

const WHATSAPP_NUMBER = '923077910283';

export function WhatsAppButton() {
  const { t } = useLanguage();
  
  const handleClick = () => {
    const message = encodeURIComponent('Hello! This is Hasib — a web developer focused on creating modern, responsive, and high-quality websites that help businesses grow online. How can I help you today?');
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  return (
    <motion.button
      onClick={handleClick}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-full bg-[#25D366] text-white font-medium shadow-lg shadow-[#25D366]/30 hover:shadow-xl hover:shadow-[#25D366]/40 transition-shadow group"
      aria-label={t.common.whatsappOrder}
    >
      <MessageCircle className="w-6 h-6" />
      <span className="hidden sm:inline whitespace-nowrap">{t.common.whatsappOrder}</span>
      
      {/* Pulse effect */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />
    </motion.button>
  );
}
