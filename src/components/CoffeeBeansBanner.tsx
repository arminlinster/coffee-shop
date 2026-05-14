import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function CoffeeBeansBanner() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1559056191-491c7c906660?auto=format&fit=crop&q=80&w=2070" 
          alt="Coffee Beans"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-coffee-dark/40" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="bg-white/90 backdrop-blur-md p-10 md:p-16 rounded-[40px] max-w-3xl shadow-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-coffee-dark mb-6 leading-tight">
              探索我們最頂級的<br />
              莊園咖啡豆
            </h2>
            <p className="text-gray-600 text-lg mb-10 max-w-md leading-relaxed">
              每一顆咖啡豆都經過嚴格篩選與匠心烘焙，為您保留最純粹的產地風情。
            </p>
            <button className="bg-coffee-dark text-white px-8 py-4 rounded-full font-bold hover:bg-coffee-accent transition-all flex items-center gap-2 group shadow-lg shadow-coffee-dark/20">
              探索全系列產品
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </div>
      
      {/* Scattered Beans Decor */}
      <div className="absolute top-10 right-10 w-32 h-32 opacity-20 pointer-events-none">
        <img src="https://images.unsplash.com/photo-1580915411954-282cb1b0d780?auto=format&fit=crop&q=80&w=300" className="rounded-full" alt="" />
      </div>
    </section>
  );
}
