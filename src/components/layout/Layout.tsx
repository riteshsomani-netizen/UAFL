import React from 'react';
import { Car, Phone, Mail, MapPin } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-brand-paper/80 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <div className="flex flex-col">
            <h1 className="text-xl font-serif font-black tracking-tight text-brand-blue uppercase leading-none">UDAY</h1>
            <p className="text-[9px] font-sans font-bold tracking-[0.3em] uppercase text-brand-gold mt-1 pl-0.5">Autofinance LLP</p>
          </div>
        </div>
        
        <nav className="hidden md:flex items-center gap-10 text-[11px] font-bold uppercase tracking-widest text-slate-500">
          <a href="#services" className="hover:text-brand-blue transition-colors">Equity Options</a>
          <a href="#documents" className="hover:text-brand-blue transition-colors">Documentation</a>
          <a href="#apply" className="bg-brand-blue px-8 py-3 text-white hover:bg-brand-blue/90 transition-all shadow-sm">
            Check Eligibility
          </a>
        </nav>

        <div className="flex items-center gap-4 text-brand-blue md:hidden">
           <Phone size={18} />
        </div>
      </div>
    </header>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-blue py-20 text-white/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-3">
          <div className="space-y-6">
            <div className="flex flex-col">
              <span className="text-2xl font-serif font-bold text-white tracking-tight uppercase">UDAY <span className="text-brand-gold italic">Autofinance</span></span>
              <p className="text-[10px] tracking-[0.2em] uppercase opacity-40 mt-1">Associated with Maruti Suzuki Showrooms</p>
            </div>
            <p className="text-sm font-serif italic border-l border-brand-gold/30 pl-4 py-1 leading-relaxed">
              "Providing Fast-track Liquidity for the Modern Car Owner."
            </p>
          </div>
          
          <div className="space-y-6">
            <h3 className="text-[10px] uppercase font-bold tracking-[0.2em] text-white/40">Inquiries</h3>
            <ul className="space-y-4 text-sm font-serif">
              <li className="flex items-center gap-3">
                <Phone size={14} className="text-brand-gold" />
                <span className="italic">+91 (Auto) Finance Helpline</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={14} className="text-brand-gold" />
                <span className="italic">info@udayautofinance.com</span>
              </li>
            </ul>
          </div>
          
          <div className="space-y-6">
            <h3 className="text-[10px] uppercase font-bold tracking-[0.2em] text-white/40">Administrative</h3>
            <ul className="space-y-4 text-xs tracking-widest uppercase font-bold">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li className="text-[9px] opacity-20 pt-8 mt-4 border-t border-white/5 tracking-normal italic capitalize">© 2026 Uday Autofinance LLP. Gujarat, India.</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};
