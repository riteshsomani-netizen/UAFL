import React from 'react';
import { motion } from 'motion/react';
import { Car, CreditCard, Repeat, Sparkles } from 'lucide-react';
import { cn } from '../../lib/utils';

export const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-brand-paper pt-20 pb-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-12 xl:col-span-7">
            <motion.p 
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               className="text-[11px] font-bold uppercase tracking-[0.4em] text-brand-gold mb-8"
            >
               Personalized Car Loan Offers
            </motion.p>
            
            <h1 className="text-5xl font-serif italic tracking-tight text-brand-blue sm:text-7xl md:text-8xl leading-[1.05] mb-12">
              Unlock up to <span className="text-brand-gold">85%</span> of your car's valuation.
            </h1>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 border-t border-brand-blue/10 pt-12">
               <div className="space-y-4">
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-blue/40">The Premise</h3>
                  <p className="text-lg font-serif italic text-slate-700 leading-relaxed">
                    તમારી ગાડી પર પર્સનલ યુઝ માટે ખાસ લોન ઓફર. Expert orientation for all Maruti Suzuki owners.
                  </p>
               </div>
               <div className="space-y-4">
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-blue/40">Processing</h3>
                  <p className="text-3xl font-serif italic text-brand-blue">2 — 3 Days</p>
                  <p className="text-xs text-slate-500 font-medium tracking-wide">Fast-track approval available with minimal documentation.</p>
               </div>
            </div>
          </div>
          
          <div className="hidden xl:col-span-5 xl:flex items-center justify-end">
             <div className="relative w-full aspect-[4/5] bg-brand-blue overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1200" 
                  alt="Premium Car Interior"
                  className="w-full h-full object-cover opacity-60 mix-blend-luminosity scale-110 hover:scale-100 transition-transform duration-1000"
                />
                <div className="absolute inset-0 border-[20px] border-brand-paper/10 pointer-events-none" />
                <div className="absolute bottom-8 left-8 text-white z-10">
                   <p className="text-[9px] uppercase tracking-[0.3em] font-bold opacity-60 mb-2">Established 2024</p>
                   <p className="text-xl font-serif italic">In alignment with industry standards.</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Services: React.FC = () => {
  const items = [
    {
      title: "New Cash Liquidity",
      titleGu: "ગાડી પર લોન",
      desc: "Instant funds based on current valuation for cars with no active loans. Liquidity unlocked in 48 hours.",
    },
    {
      title: "Loan Refinancing",
      titleGu: "જૂની લોન ટ્રાન્સફર",
      desc: "Close your existing high-EMI loan and switch to competitive rates with optional top-up amounts.",
    },
    {
      title: "Used Car Finance",
      titleGu: "જૂની ગાડી માટે લોન",
      desc: "Simplified acquisition capital for pre-owned Maruti Suzuki vehicles with showroom verification.",
    }
  ];

  return (
    <section id="services" className="py-32 bg-brand-paper border-t border-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-24">
           <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-gold mb-4">Service Portfolio</p>
           <h2 className="text-5xl font-serif italic text-brand-blue leading-tight">Structured Equity Solutions for Your Vehicle Assets.</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {items.map((item, i) => (
            <motion.div 
              key={item.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: i * 0.2 }}
              className="group border-l-2 border-brand-blue/10 pl-8 space-y-6 hover:border-brand-gold transition-colors duration-500"
            >
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-brand-blue mb-2">{item.title}</h3>
                <p className="text-[10px] font-bold text-brand-gold uppercase tracking-[0.2em] italic">{item.titleGu}</p>
              </div>
              <p className="text-slate-500 text-sm font-serif italic leading-relaxed py-4 border-y border-gray-50">
                {item.desc}
              </p>
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-brand-blue opacity-40 group-hover:opacity-100 group-hover:text-brand-gold transition-all">
                 <span>View Requirements</span>
                 <Sparkles size={12} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
