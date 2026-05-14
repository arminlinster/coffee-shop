import React from 'react';
import { Mail } from 'lucide-react';
import { motion } from 'motion/react';

export default function Newsletter() {
  return (
    <section className="py-24 bg-coffee-dark text-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-coffee-accent/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-coffee-brown/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">加入我們，享 85 折優惠！</h2>
          <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
            立即訂閱我們的電子報，獲取最新咖啡豆資訊、衝煮技巧以及專屬折扣碼。
          </p>

          <form className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
            <div className="relative flex-grow">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="email"
                placeholder="您的電子郵件地址"
                className="w-full bg-white/10 border border-white/20 rounded-full py-4 pl-12 pr-6 text-white focus:outline-none focus:ring-2 focus:ring-coffee-accent transition-all placeholder:text-gray-500"
                required
              />
            </div>
            <button
              type="submit"
              className="bg-white text-coffee-dark font-bold px-10 py-4 rounded-full hover:bg-coffee-light hover:scale-105 transition-all shadow-lg shadow-white/10"
            >
              訂閱
            </button>
          </form>
          <p className="mt-6 text-xs text-gray-500">
            預計每週發送兩次。您可以隨時取消訂閱。
          </p>
        </motion.div>
      </div>
    </section>
  );
}
