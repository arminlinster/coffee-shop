import React from 'react';
import { Star, Quote } from 'lucide-react';
import { motion } from 'motion/react';

const testimonials = [
  {
    id: 1,
    name: "陳曉明",
    role: "創意總監",
    content: "這裡的咖啡不僅香醇，環境更是令人放鬆。是我每天早晨必經的靈感來源。",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: 2,
    name: "李美玲",
    role: "烘焙愛好者",
    content: "他們的甜點層次分明，甜而不膩。特別是肉桂捲，配上一杯義式濃縮簡直絕配。",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: 3,
    name: "張建國",
    role: "軟體工程師",
    content: "對於一個對咖啡因有重度依賴的人來說，這裡的手沖咖啡是我喝過最穩定的。",
    rating: 4,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-coffee-dark mb-16 tracking-tight">
          來自顧客的真實評價
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-coffee-light/30 p-8 rounded-[32px] relative text-left hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-coffee-light"
            >
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-coffee-brown text-white rounded-full flex items-center justify-center">
                <Quote size={20} fill="currentColor" />
              </div>
              
              <div className="flex gap-1 mb-6 text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    fill={i < t.rating ? "currentColor" : "none"} 
                    className={i >= t.rating ? "text-gray-300" : ""}
                  />
                ))}
              </div>

              <p className="text-gray-600 mb-8 leading-relaxed italic">
                "{t.content}"
              </p>

              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm" />
                <div>
                  <h4 className="font-bold text-coffee-dark">{t.name}</h4>
                  <p className="text-sm text-gray-400">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
