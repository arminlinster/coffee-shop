/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryGrid from './components/CategoryGrid';
import ProductSlider from './components/ProductSlider';
import CoffeeBeansBanner from './components/CoffeeBeansBanner';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

const coffeeProducts = [
  {
    id: 1,
    name: "Lungo 咖啡",
    description: "經典漫長萃取義式咖啡，口感溫潤豐富，帶有些許焦糖香氣。",
    price: "200",
    image: "/images/Rectangle 7.png"
  },
  {
    id: 2,
    name: "摩卡奇諾",
    description: "頂級黑巧克力與濃縮咖啡的完美契合，鋪上細緻奶泡。",
    price: "240",
    image: "/images/Rectangle 7-1.png"
  },
  {
    id: 3,
    name: "低溫慢萃冷萃咖啡",
    description: "12小時低溫緩慢萃取，酸度極低，果香明亮清新。",
    price: "220",
    image: "/images/Rectangle 7-2.png"
  },
  {
    id: 4,
    name: "經典卡布奇諾",
    description: "完美比例的濃縮咖啡、熱牛奶與綿密奶泡，上方灑有可可粉。",
    price: "180",
    image: "/images/Rectangle 7-3.png"
  },
  {
    id: 5,
    name: "海鹽焦糖拿鐵",
    description: "微鹹海鹽帶出焦糖的層次厚度，搭配濃郁拿鐵風味。",
    price: "230",
    image: "/images/Rectangle 7-4.png"
  }
];

const dessertProducts = [
  {
    id: 1,
    name: "法式檸檬塔",
    description: "酥脆塔皮搭配清新爽口的檸檬乳酪，酸甜平衡得恰到好處。",
    price: "180",
    image: "/images/Rectangle 7-5.png"
  },
  {
    id: 2,
    name: "提拉米蘇",
    description: "傳統義式配方，手指餅乾吸飽濃縮咖啡酒，搭配香濃馬斯卡彭。",
    price: "220",
    image: "/images/Rectangle 7-6.png"
  },
  {
    id: 3,
    name: "抹茶紅豆千層",
    description: "靜岡抹茶層層堆疊，內餡包裹著飽滿的萬丹蜜紅豆。",
    price: "250",
    image: "/images/Rectangle 7-7.png"
  },
  {
    id: 4,
    name: "經典肉桂捲",
    description: "手工揉製麵團，捲入濃厚肉桂香氣與核桃，淋上楓糖糖霜。",
    price: "150",
    image: "/images/Rectangle 7-8.jpg"
  }
];

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <CategoryGrid />
        <ProductSlider 
          title="特選咖啡" 
          subtitle="Our Special Coffee" 
          products={coffeeProducts} 
        />
        <ProductSlider 
          title="特選甜點" 
          subtitle="Our Special Dessert" 
          products={dessertProducts} 
        />
        <CoffeeBeansBanner />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}

