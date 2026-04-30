/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Laptop, 
  Smartphone, 
  Monitor, 
  Battery, 
  Cpu, 
  Settings, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  Facebook, 
  Phone, 
  MessageSquare,
  ChevronRight,
  Menu,
  X,
  CreditCard
} from 'lucide-react';

// --- Constants & Data ---

const SERVICES = [
  {
    id: 'mac-repair',
    title: 'ซ่อม Macbook / iMac / iPhone iPad / Watch',
    description: 'แก้ไขทุกอาการเสีย ตั้งแต่จอแตก แบตเสื่อม ไปจนถึงซ่อมเมนบอร์ดระดับ Chip Level',
    icon: <Laptop className="w-6 h-6" />,
    features: ['เปลี่ยนหน้าจอแท้', 'เปลี่ยนแบตเตอรี่', 'ซ่อมบอร์ดโดนน้ำ', 'อัปเกรดความเร็ว']
  },
  {
    id: 'iphone-repair',
    title: 'ซ่อม Notebook All model / PC',
    description: 'บริการเปลี่ยนอะไหล่ด่วน รอรับได้เลย อะไหล่คุณภาพมาตรฐานสูง',
    icon: <Smartphone className="w-6 h-6" />,
    features: ['เปลี่ยนจอด่วน', 'เปลี่ยนแบตเตอรี่', 'กู้ข้อมูล', 'ซ่อมระบบวงจรไฟ ระดับสูง เปลี่ยนชิพ IC ไล่ระบบวงจร']
  },
  {
    id: 'pos-repair',
    title: 'ซ่อม POS เครื่องคิดเงิน',
    description: 'ศูนย์บริการซ่อมบำรุงเครื่อง POS และอุปกรณ์ Hardware สำหรับร้านค้า',
    icon: <CreditCard className="w-6 h-6" />,
    features: ['ซ่อมเครื่อง POS', 'จอแตก จอเสีย กระพริบ ขึ้นเส้น ภาพไม่ออก เปลี่ยนรอรับได้เลย', 'ซ่อมเครื่องพิมพ์ใบเสร็จ', 'Maintenance รายปี']
  }
];

const KNOWLEDGE_BASE = [
  {
    title: 'วิธีดูแลแบตเตอรี่ MacBook ให้ใช้งานได้ยาวนาน',
    category: 'Battery Care',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'วิธีสำรองข้อมูล Mac ด้วย Time Machine อย่างมืออาชีพ',
    category: 'Backup',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'ย้ายข้อมูลสู่ Mac เครื่องใหม่ด้วย Migration Assistant',
    category: 'Setup',
    image: 'https://images.unsplash.com/photo-1541806756041-945763e00cf7?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'วิธีอัปเกรด macOS ให้เป็นเวอร์ชั่นล่าสุดอย่างปลอดภัย',
    category: 'macOS',
    image: 'https://images.unsplash.com/photo-1614332287897-cdc485fa562d?auto=format&fit=crop&q=80&w=800'
  }
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'หน้าหลัก', href: '#home' },
    { name: 'บริการของเรา', href: '#services' },
    { name: 'ความรู้เทคนิค', href: '#knowledge' },
    { name: 'ติดต่อเรา', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#home" className="text-xl font-bold tracking-tight text-apple-text">
          Kmacthailand
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium text-apple-text/80 hover:text-apple-blue transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        <button 
          className="md:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-16 left-0 w-full bg-white border-b border-gray-100 flex flex-col p-6 gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-lg font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SectionHeading = ({ children, subtitle, light = false, titleStyle = {} }: { children: React.ReactNode, subtitle?: string, light?: boolean, titleStyle?: React.CSSProperties }) => (
  <div className="text-center mb-16 px-6">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      style={titleStyle}
      className={`text-3xl md:text-5xl font-bold tracking-tight mb-4 ${light ? 'text-white' : 'text-apple-text'}`}
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className={`text-lg max-w-2xl mx-auto ${light ? 'text-white/60' : 'text-apple-text/60'}`}
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen selection:bg-apple-blue selection:text-white">
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-white">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1620121692029-d088224efc74?auto=format&fit=crop&q=80&w=2000" 
            alt="MacBook Pro Background"
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        
        <div className="container relative z-10 mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-semibold tracking-widest text-[#86868b] uppercase border border-gray-200 rounded-full">
              Pattaya Best Repair Service
            </span>
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-apple-text mb-6">
              KMACTHAILAND
            </h1>
            <p className="text-xl md:text-2xl text-[#86868b] max-w-2xl mx-auto mb-10 leading-relaxed">
              KmacThailand ของเราบริการด้านการซ่อม-ขายผลิตภัณฑ์ Apple ทุกชนิด Notebook ทุกแบรน ลำโพง JBL Marshell อะไหล่ระดับพรีเมี่ยม วิเคาห์งานซ่อมที่แม่นยำ ตรงจุด และการันตีงานซ่อมที่ได้รับมาตรฐาน ที่ดีที่สุดในพัทยา
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="#contact" 
                className="px-8 py-4 bg-apple-text text-white rounded-full font-semibold hover:bg-black transition-all transform hover:scale-105"
              >
                จองคิวซ่อม / ปรึกษาฟรี
              </a>
              <a 
                href="#services" 
                className="group px-8 py-4 text-apple-blue font-semibold flex items-center gap-2 hover:underline"
              >
                ดูบริการทั้งหมด <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-apple-text/20 rounded-full flex justify-center p-1">
            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-1 h-2 bg-apple-text/40 rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-[#F5F5F7]">
        <div className="container mx-auto max-w-7xl">
          <SectionHeading 
            subtitle="เราดูแลอุปกรณ์ของคุณเหมือนเป็นของเราเอง ด้วยเครื่องมือที่ทันสมัยและทีมช่างที่ผ่านการอบรมเฉพาะทาง"
          >
            Service All
          </SectionHeading>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-6">
            {SERVICES.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all group"
              >
                <div className="w-12 h-12 bg-apple-gray flex items-center justify-center rounded-2xl mb-6 text-apple-blue group-hover:bg-apple-blue group-hover:text-white transition-colors duration-500">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-[#86868b] mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-3">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm font-medium text-apple-text">
                      <ShieldCheck className="w-4 h-4 text-green-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Knowledge Base */}
      <section id="knowledge" className="py-24 bg-white">
        <div className="container mx-auto max-w-7xl px-6">
          <SectionHeading subtitle="เกร็ดความรู้และเทคนิคการใช้งาน MacBook จากวิศวกรผู้เชี่ยวชาญ">
            เกร็ดความรู้และเทคนิคการใช้งาน
          </SectionHeading>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {KNOWLEDGE_BASE.map((article, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-3xl aspect-[16/10] cursor-pointer"
              >
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-8 flex flex-col justify-end">
                  <span className="text-white/60 text-xs font-semibold tracking-wider uppercase mb-2">
                    {article.category}
                  </span>
                  <h3 className="text-white text-2xl font-bold leading-tight group-hover:text-apple-blue transition-colors">
                    {article.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats/Trust Bar */}
      <section className="py-20 bg-apple-text text-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { label: 'งานซ่อมสะสม', value: '1,000+' },
              { label: 'ลูกค้าพึงพอใจ', value: '99%' },
              { label: 'ประสบการณ์', value: '15 ปี' },
              { label: 'การรับประกันสูงสุด', value: '1 ปี' },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-3xl md:text-5xl font-bold mb-2">{stat.value}</div>
                <div className="text-white/60 text-sm tracking-wide uppercase">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map & Contact */}
      <section id="contact" className="py-24 bg-white relative">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">ติดต่อเรา</h2>
              <p className="text-xl text-[#86868b] mb-12">เราพร้อมให้บริการและคำปรึกษาปัญหาด้านเทคนิคทุกวัน</p>
              
              <div className="space-y-12">
                {/* Address Block */}
                <div className="flex gap-8 group">
                  <div className="w-14 h-14 bg-apple-gray rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-apple-text group-hover:text-white transition-all duration-300">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-apple-blue uppercase tracking-widest mb-2 block">Location</span>
                    <h4 className="font-bold text-2xl mb-2 text-apple-text">ศูนย์บริการพัทยา</h4>
                    <p className="text-[#86868b] text-lg leading-relaxed">
                      เคแม็คไทยแลนด์ - ศูนย์บริการซ่อมโน๊ตบุ๊ค, แม็ค, ไอโฟน - พัทยา <br />
                      <span className="text-sm mt-1 block font-medium text-apple-text/80">🕑 เปิดบริการทุกวัน: 10:30 - 20:00 น.</span>
                    </p>
                  </div>
                </div>
                
                {/* Phone Block */}
                <div className="flex gap-8 group">
                  <div className="w-14 h-14 bg-apple-gray rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-apple-text group-hover:text-white transition-all duration-300">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-apple-blue uppercase tracking-widest mb-2 block">Direct Call</span>
                    <h4 className="font-bold text-2xl mb-2 text-apple-text">สายด่วนงานซ่อม</h4>
                    <a href="tel:0827137106" className="text-lg text-apple-text hover:text-apple-blue transition-colors flex items-center gap-2">
                       082-713-7106 <span className="text-xs text-[#86868b]">(คุณกร)</span>
                    </a>
                  </div>
                </div>

                {/* Social Block */}
                <div className="flex gap-8 group">
                  <div className="w-14 h-14 bg-apple-gray rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#1877F2] group-hover:text-white transition-all duration-300">
                    <Facebook className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-apple-blue uppercase tracking-widest mb-2 block">Facebook Page</span>
                    <h4 className="font-bold text-2xl mb-2 text-apple-text">ติดตามผลงาน</h4>
                    <a 
                      href="https://www.facebook.com/kmacpattaya" 
                      target="_blank" 
                      rel="noreferrer"
                      className="text-lg text-[#86868b] hover:text-[#1877F2] transition-colors decoration-dotted"
                    >
                      ศูนย์บริการซ่อม Notebook PC Mac - พัทยา Kmacthailand
                    </a>
                  </div>
                </div>

                <div className="pt-8 border-t border-gray-100 flex flex-col sm:flex-row gap-4">
                   <button className="flex-1 bg-[#06C755] text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:opacity-90 active:scale-95 transition-all shadow-lg shadow-green-200">
                     <MessageSquare className="w-6 h-6" />
                      LineID 0827137106
                   </button>
                   <a 
                     href="https://maps.app.goo.gl/aqJ4sPQXviHkkeEC7" 
                     target="_blank" 
                     rel="noreferrer"
                     className="flex-1 bg-white border-2 border-apple-gray text-apple-text py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-apple-gray transition-all"
                   >
                     <MapPin className="w-6 h-6" />
                     เปิด Google Maps
                   </a>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square lg:aspect-auto lg:h-[700px] w-full rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white"
            >
              <div className="absolute inset-0 bg-[#F5F5F7] flex flex-col items-center justify-center text-center p-12">
                <div className="w-20 h-20 bg-white rounded-3xl shadow-xl flex items-center justify-center mb-6">
                  <MapPin className="w-10 h-10 text-apple-blue" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Kmacthailand - Pattaya</h3>
                <p className="text-[#86868b] mb-8 max-w-sm">ศูนย์ซ่อมมาตรฐานพัทยา ตั้งอยู่ใจกลางเมือง เดินทางสะดวก พร้อมที่จอดรถ</p>
                <div className="w-full h-full min-h-[300px] bg-white rounded-2xl overflow-hidden relative border border-gray-100">
                   {/* Simplified visual map representation */}
                   <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/light-v10/static/12.9235,100.8824,14,0/800x800?access_token=pk.xxx')] bg-cover bg-center grayscale shadow-inner">
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                         <div className="relative">
                            <div className="absolute -inset-4 bg-apple-blue/20 rounded-full animate-ping"></div>
                            <div className="relative w-8 h-8 bg-apple-blue rounded-full border-4 border-white shadow-lg"></div>
                         </div>
                      </div>
                   </div>
                   <div className="absolute bottom-6 left-6 right-6">
                      <a 
                        href="https://maps.app.goo.gl/aqJ4sPQXviHkkeEC7" 
                        target="_blank" 
                        rel="noreferrer"
                        className="block w-full bg-white py-4 rounded-xl text-apple-text font-bold text-center shadow-lg hover:bg-apple-gray transition-colors"
                      >
                         ดูเส้นทางบน Google Maps
                      </a>
                   </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#F5F5F7] py-12 border-t border-gray-200">
        <div className="container mx-auto px-6 max-w-7xl text-[#86868b] text-xs leading-relaxed">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
            <div className="col-span-1 md:col-span-2">
               <h4 className="text-apple-text font-bold text-sm mb-4">Kmacthailand</h4>
               <p className="max-w-md">
                 ศูนย์ซ่อมอิเล็กทรอนิกส์และอุปกรณ์ Apple ประสิทธิภาพสูงในพัทยา มุ่งเน้นความโปร่งใส รวดเร็ว และคุณภาพงานซ่อมที่ยั่งยืน 
                 เชี่ยวชาญการซ่อมเมนบอร์ดและระบบ POS ทุกรูปแบบ
               </p>
            </div>
            <div>
               <h4 className="text-apple-text font-bold text-sm mb-4">บริการเด่น</h4>
               <ul className="space-y-2">
                 <li>ซ่อม MacBook พัทยา</li>
                 <li>เปลี่ยนแบต MacBook</li>
                 <li>กู้ข้อมูล Hard Drive</li>
                 <li>ระบบ POS ร้านอาหาร</li>
               </ul>
            </div>
            <div>
               <h4 className="text-apple-text font-bold text-sm mb-4">SEO Tags</h4>
               <p>
                 ซ่อมแม็คบุ๊คพัทยา, ซ่อม iPhone พัทยา, MacBook Repair Pattaya, 
                 เปลี่ยนจอแม็คบุ๊ค, ช่างซ่อมคอมพิวเตอร์ พัทยา, ซ่อมPOS เครื่องคิดเงินทุกรุ่น, ซ่อมลำโพง JBL Marshell พัทยา
               </p>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
             <p>© 2026 Kmacthailand. All rights reserved.</p>
             <div className="flex gap-6">
                <span>Privacy Policy</span>
                <span>Terms of Service</span>
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
