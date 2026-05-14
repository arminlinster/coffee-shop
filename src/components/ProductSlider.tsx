import React from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
}

interface ProductSliderProps {
  title: string;
  subtitle: string;
  products: Product[];
}

export default function ProductSlider({ title, subtitle, products }: ProductSliderProps) {
  const [scrollPosition, setScrollPosition] = React.useState(0);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (containerRef.current) {
      const scrollAmount = 320;
      containerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-20 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-coffee-dark mb-2 tracking-tight uppercase">
              {title}
            </h2>
            <div className="w-20 h-1 bg-coffee-accent" />
          </div>
          <div className="flex space-x-4">
            <button 
              onClick={() => scroll('left')}
              className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-coffee-brown hover:text-white transition-all shadow-sm"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-coffee-brown hover:text-white transition-all shadow-sm"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        <div 
          ref={containerRef}
          className="flex space-x-8 overflow-x-auto pb-8 scrollbar-hide snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              className="flex-shrink-0 w-[280px] md:w-[320px] bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group snap-start border border-gray-100"
            >
              <div className="relative h-[240px] overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-gray-600 hover:text-red-500 transition-colors">
                  <Heart size={20} />
                </button>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-coffee-dark mb-2">{product.name}</h3>
                <p className="text-gray-500 text-sm mb-4 line-clamp-2 leading-relaxed">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-coffee-brown">
                    NT$ {product.price}
                  </span>
                  <button className="bg-coffee-dark text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-coffee-accent transition-colors">
                    立即訂購
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
