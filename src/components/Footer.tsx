import React from 'react';
import { Facebook, Instagram, Twitter, Linkedin, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const socialLinks = [
    { icon: Instagram, href: '#' },
    { icon: Facebook, href: '#' },
    { icon: Twitter, href: '#' },
    { icon: Linkedin, href: '#' },
  ];

  return (
    <footer className="bg-white pt-20 pb-10 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand & Info */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold font-heading text-coffee-dark tracking-tighter">coffea</h2>
            <p className="text-gray-500 leading-relaxed max-w-xs">
              傳承匠心工藝，分享純粹香醇。讓每一杯咖啡伴您度過美好時光。
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-coffee-accent hover:border-coffee-accent transition-all"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold text-coffee-dark">聯繫我們</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-500">
                <MapPin size={20} className="text-coffee-accent flex-shrink-0" />
                <span>台北市大安區忠孝東路四段 88 號</span>
              </li>
              <li className="flex items-center gap-3 text-gray-500">
                <Phone size={20} className="text-coffee-accent flex-shrink-0" />
                <span>(02) 2712-3456</span>
              </li>
              <li className="flex items-center gap-3 text-gray-500">
                <Mail size={20} className="text-coffee-accent flex-shrink-0" />
                <span>info@coffea.tw</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold text-coffee-dark">快速連結</h4>
            <ul className="space-y-3">
              {['所有咖啡', '烘焙甜點', '咖啡豆專區', '禮品盒'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-500 hover:text-coffee-accent transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Information */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold text-coffee-dark">服務資訊</h4>
            <ul className="space-y-3">
              {['隱私權政策', '服務條款', '運送規則', '常見問題'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-500 hover:text-coffee-accent transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            © 2024 Coffea Coffee Roasters. All rights reserved.
          </p>
          <p className="text-sm text-gray-400">
            Made with ❤️ for coffee lovers.
          </p>
        </div>
      </div>
    </footer>
  );
}
