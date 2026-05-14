import React from 'react';
import { Coffee, Cloud, CupSoda, CakeSlice } from 'lucide-react';
import { motion } from 'motion/react';

const categories = [
  { name: '熱咖啡', icon: Coffee, label: 'Hot Coffee' },
  { name: '冷咖啡', icon: Cloud, label: 'Cold Coffee' },
  { name: '杯裝咖啡', icon: CupSoda, label: 'Cup Coffee' },
  { name: '特選甜點', icon: CakeSlice, label: 'Dessert' },
];

export default function CategoryGrid() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center group cursor-pointer"
            >
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-coffee-light flex items-center justify-center text-coffee-brown group-hover:bg-coffee-brown group-hover:text-white transition-all duration-300 mb-4 shadow-sm group-hover:shadow-lg group-hover:-translate-y-1">
                <cat.icon size={40} />
              </div>
              <h3 className="font-bold text-coffee-dark mb-1">{cat.name}</h3>
              <p className="text-gray-400 text-sm">{cat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
