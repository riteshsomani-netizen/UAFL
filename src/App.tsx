import { Header, Footer } from './components/layout/Layout';
import { Hero, Services } from './components/home/Content';
import { Documents } from './components/home/Documents';
import { LeadForm } from './components/home/LeadForm';
import { FAQ } from './components/home/FAQ';
import { LoanAdvisor } from './components/ai/LoanAdvisor';
import { Phone, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      
      <main className="flex-grow">
        <Hero />
        
        <Services />

        <section className="bg-brand-blue py-32 text-white overflow-hidden relative">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
             <div className="lg:grid lg:grid-cols-12 lg:gap-24 items-center">
                <div className="lg:col-span-6 space-y-10">
                   <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-gold">The Association</p>
                   <h2 className="text-5xl font-serif italic leading-tight">
                     Authorized Collaboration with <span className="text-brand-gold">Maruti Suzuki</span> Showrooms.
                   </h2>
                   <p className="text-xl font-serif italic text-white/50 leading-relaxed">
                     Bringing institutional-grade financial liquidity directly to the esteemed clientele of Maruti Suzuki across Gujarat.
                   </p>
                   <div className="flex gap-12 pt-8 border-t border-white/5">
                      <div>
                         <p className="text-3xl font-serif italic text-brand-gold">1000+</p>
                         <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 mt-2">Active Portfolios</p>
                      </div>
                      <div>
                         <p className="text-3xl font-serif italic text-brand-gold">0.9%*</p>
                         <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 mt-2">Interest Benchmark</p>
                      </div>
                   </div>
                </div>

                <div className="mt-20 lg:mt-0 lg:col-span-6">
                   <div className="p-1 bg-white/5 border border-white/10 shadow-2xl">
                        <LeadForm />
                   </div>
                </div>
             </div>
          </div>
        </section>

        <Documents />

        <FAQ />

        {/* CTA Section */}
        <section className="bg-brand-paper py-32 border-t border-gray-100">
           <div className="mx-auto max-w-4xl px-4 text-center space-y-10">
              <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-gold">Finalize Case</p>
              <h2 className="text-6xl font-serif italic text-brand-blue tracking-tight">Commence your evaluation.</h2>
              <p className="text-lg font-serif italic text-slate-500 max-w-2xl mx-auto">
                 Our professionals are available for personal orientation to guide your financial transition.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
                 <a 
                   href="tel:+910000000000"
                   className="w-full sm:w-auto h-16 flex items-center justify-center gap-4 bg-brand-blue px-12 text-[11px] font-bold uppercase tracking-[0.3em] text-white shadow-xl hover:translate-y-[-1px] transition-all"
                 >
                   Establish Contact
                 </a>
                 <button 
                   onClick={() => document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' })}
                   className="w-full sm:w-auto h-16 flex items-center justify-center gap-4 border border-brand-blue px-12 text-[11px] font-bold uppercase tracking-[0.3em] text-brand-blue hover:bg-slate-50 transition-all"
                 >
                   Digital Application
                 </button>
              </div>
           </div>
        </section>
      </main>

      <Footer />
      
      <LoanAdvisor />
    </div>
  );
}
