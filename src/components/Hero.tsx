import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center overflow-hidden bg-coffee-dark">
      {/* Background Image Placeholder */}
      <div 
        className="absolute inset-0 z-0 opacity-60 bg-cover bg-center"
        style={{ 
          backgroundImage: `url('/images/hero-bg.png')` 
        }}
      />
      
      {/* Overlay Gradient */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-coffee-dark/80 to-transparent" />

      <div className="relative z-20 max-w-7xl mx-auto px-4 md:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <span className="text-coffee-accent font-medium tracking-widest uppercase mb-4 block">
            歡迎光臨
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            我們為您提供<br />
            城市中最香醇的咖啡！
          </h1>
          <p className="text-gray-300 text-lg mb-8 max-w-lg leading-relaxed">
            從精選咖啡豆到手沖藝術，我們致力於為每一位客人帶來最極致的味蕾享受。
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-coffee-dark px-10 py-4 rounded-full font-bold text-lg hover:bg-coffee-light transition-colors flex items-center gap-2"
          >
            立即訂購
            <ArrowRight size={20} />
          </motion.button>
        </motion.div>
      </div>

      {/* Decorative Coffee Beans */}
      <motion.div 
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 right-10 md:right-20 z-20 hidden lg:block"
      >
        <div className="text-white/20 text-9xl font-bold rotate-12 select-none pointer-events-none">
          COFFEA
        </div>
      </motion.div>
    </section>
  );
}
