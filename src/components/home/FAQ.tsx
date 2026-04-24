import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from '../../lib/utils';

interface FAQItemProps {
  question: string;
  answer: string;
  questionGu: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer, questionGu }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="border-b border-gray-100 last:border-0 overflow-hidden">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between py-8 text-left group"
      >
        <div className="space-y-2">
          <h4 className="text-lg font-serif italic text-brand-blue transition-colors group-hover:text-brand-gold">{question}</h4>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 italic">{questionGu}</p>
        </div>
        <div className={cn("transition-transform duration-300", isOpen ? "rotate-180" : "")}>
           <ChevronDown size={18} className="text-brand-gold" />
        </div>
      </button>
      
      <motion.div 
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        className="overflow-hidden"
      >
        <p className="pb-8 text-sm text-slate-500 font-medium leading-relaxed italic border-l border-brand-gold/20 pl-6">
          {answer}
        </p>
      </motion.div>
    </div>
  );
};

export const FAQ: React.FC = () => {
  const faqs = [
    {
      question: "What are the prevailing interest rates?",
      questionGu: "ઇન્ટરેસ્ટ રેટ કેટલો છે?",
      answer: "Rates are determined by our banking partners based on your comprehensive financial profile. We negotiate to secure the most favorable market terms for our clients."
    },
    {
      question: "What is the standard processing time?",
      questionGu: "પ્રોસેસમાં કેટલો સમય લાગશે?",
      answer: "Under standard conditions, the entire lifecycle from documentation to disbursement is concluded within two to three business days."
    },
    {
      question: "Can I refinance an existing car loan?",
      questionGu: "શું મારી લોન ચાલુ હોય તો બીજી લોન મળી શકે?",
      answer: "Indeed. Our Refinance and Balance Transfer services allow you to optimize your existing liabilities while unlocking additional liquidity."
    },
    {
      question: "What is the maximum financing available?",
      questionGu: "મને કેટલો લોન મળી શકે?",
      answer: "We offer financing up to 85% of the vehicle's independent market valuation, subject to asset condition and showroom verification."
    }
  ];

  return (
    <section className="bg-brand-paper py-32 border-t border-gray-100">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-left space-y-4 mb-20">
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-gold">Information Center</p>
          <h2 className="text-5xl font-serif italic text-brand-blue">Frequent Inquiries.</h2>
        </div>
        
        <div className="border-t border-gray-100">
          {faqs.map((faq) => (
            <FAQItem key={faq.question} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
};
