import React from 'react';
import { motion } from 'motion/react';
import { FileText, CheckCircle2, ChevronRight } from 'lucide-react';

export const Documents: React.FC = () => {
  const docs = [
    { name: "PAN Card", nameGu: "પાન કાર્ડ" },
    { name: "Aadhaar Card", nameGu: "આધાર કાર્ડ" },
    { name: "Bank Statement (Last 6 Months)", nameGu: "બેંક સ્ટેટમેન્ટ" },
    { name: "RC Book (Vehicle Registration)", nameGu: "RC બુક" },
    { name: "Valid Insurance Card", nameGu: "ઇન્શ્યોરન્સ" },
    { name: "IT Return / Salary Records", nameGu: "IT રીટર્ન અથવા સેલેરી સ્લિપ" }
  ];

  return (
    <section id="documents" className="bg-brand-blue py-32 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-24 items-start">
          <div className="lg:col-span-5 space-y-8 mb-16 lg:mb-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-gold">Administrative Requirements</p>
            <h2 className="text-5xl font-serif italic leading-tight">
              A Streamlined <br />
              <span className="text-brand-gold">Verification Process.</span>
            </h2>
            <p className="text-lg font-serif italic text-white/60 leading-relaxed max-w-md">
              We operate on a zero-friction documentation model to ensure disbursement within 72 business hours.
            </p>
          </div>
          
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/10 border border-white/10">
            {docs.map((doc, index) => (
              <motion.div
                key={doc.name}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-brand-blue p-8 group hover:bg-white/5 transition-colors"
              >
                <div className="h-0.5 w-6 bg-brand-gold mb-6 group-hover:w-12 transition-all duration-500" />
                <h3 className="text-sm font-bold uppercase tracking-widest text-white mb-2">{doc.name}</h3>
                <p className="text-xs font-serif italic text-white/40">{doc.nameGu}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
