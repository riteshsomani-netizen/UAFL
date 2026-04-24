import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import { cn } from '../../lib/utils';
import { LeadFormData } from '../../types';

const formSchema = z.object({
  fullName: z.string().min(3, 'Required'),
  phone: z.string().regex(/^[0-9]{10}$/, 'Invalid phone number'),
  city: z.string().min(2, 'Required'),
  carModel: z.string().min(2, 'Required'),
  carYear: z.string().min(4, 'Required'),
  loanType: z.enum(['loan_against_car', 'refinance', 'used_car_loan']),
  currentLoanStatus: z.enum(['none', 'active']),
  currentBank: z.string().optional(),
  monthlyEMI: z.string().optional(),
  loanTenure: z.string().optional(),
  hasBouncedEMI: z.boolean().default(false),
  employmentType: z.enum(['business', 'job']),
  hasITR: z.boolean().default(false),
});

export const LeadForm: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm<LeadFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      city: '',
      carModel: '',
      carYear: '',
      loanType: 'loan_against_car',
      currentLoanStatus: 'none',
      employmentType: 'job',
      hasBouncedEMI: false,
      hasITR: false,
    }
  });

  const loanType = watch('loanType');
  const currentLoanStatus = watch('currentLoanStatus');

  const onSubmit = async (data: LeadFormData) => {
    // Simulate API call
    console.log('Form data:', data);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div id="apply" className="rounded-3xl bg-white p-8 shadow-xl border border-slate-100 text-center space-y-4">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
          <CheckCircle2 size={32} />
        </div>
        <h3 className="text-2xl font-bold text-slate-900">Application Received!</h3>
        <p className="text-slate-500 font-medium italic">
          Sir, our team will review your details and contact you within 24 hours.
          <br />આભાર, અમારો સંપર્ક કરવા બદલ.
        </p>
        <button 
          onClick={() => setIsSubmitted(false)}
          className="text-sm font-semibold text-brand-blue hover:underline"
        >
          Check another car
        </button>
      </div>
    );
  }

  return (
    <div id="apply" className="bg-white p-10 border border-gray-100 shadow-sm">
      <div className="mb-12 space-y-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-gold">Inquiry Portal</p>
        <h2 className="text-3xl font-serif italic text-brand-blue">Check Eligibility</h2>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Full Name</label>
            <input 
              {...register('fullName')}
              placeholder="Ex: Rajeshbhai Patel"
              className={cn(
                "w-full border-b border-gray-200 bg-transparent px-0 py-2 text-sm font-serif italic focus:border-brand-blue focus:outline-none transition-all placeholder:text-slate-300",
                errors.fullName && "border-red-300"
              )}
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Mobile Number</label>
            <input 
              {...register('phone')}
              placeholder="10-digit number"
              className={cn(
                "w-full border-b border-gray-200 bg-transparent px-0 py-2 text-sm font-serif italic focus:border-brand-blue focus:outline-none transition-all placeholder:text-slate-300",
                errors.phone && "border-red-300"
              )}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Vehicle Model</label>
            <input 
              {...register('carModel')}
              className="w-full border-b border-gray-200 bg-transparent px-0 py-2 text-sm font-serif italic focus:border-brand-blue focus:outline-none placeholder:text-slate-300"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Registration Year</label>
            <input 
              {...register('carYear')}
              className="w-full border-b border-gray-200 bg-transparent px-0 py-2 text-sm font-serif italic focus:border-brand-blue focus:outline-none placeholder:text-slate-300"
            />
          </div>
        </div>

        <div className="space-y-4">
          <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Select Service Category</label>
          <div className="grid grid-cols-1 gap-3">
            {[
              { value: 'loan_against_car', label: 'New Cash Liquidity', labelGu: 'ગાડી પર લોન' },
              { value: 'refinance', label: 'Loan Refinancing + Multi-Topup', labelGu: 'જૂની લોન ટ્રાન્સફર' },
              { value: 'used_car_loan', label: 'Used Vehicle Acquisition', labelGu: 'જૂની ગાડી માટે લોન' },
            ].map((opt) => (
              <label 
                key={opt.value}
                className={cn(
                  "flex items-center justify-between cursor-pointer border px-4 py-3 transition-all",
                  loanType === opt.value ? "border-brand-blue bg-brand-blue text-white" : "border-gray-100 bg-gray-50/50 hover:border-gray-200"
                )}
              >
                <div className="flex flex-col">
                  <span className={cn("text-xs font-bold uppercase tracking-widest", loanType === opt.value ? "text-white" : "text-brand-blue")}>{opt.label}</span>
                  <span className={cn("text-[10px] opacity-60 italic", loanType === opt.value ? "text-white/70" : "text-brand-gold")}>{opt.labelGu}</span>
                </div>
                <input type="radio" {...register('loanType')} value={opt.value} className="hidden" />
                {loanType === opt.value && <Sparkles size={14} className="text-brand-gold" />}
              </label>
            ))}
          </div>
        </div>

        <div className="space-y-4 p-6 border-l-4 border-brand-gold bg-gray-50">
          <div className="flex items-center justify-between">
             <label className="text-xs font-bold uppercase tracking-widest text-brand-blue">Active Lien on Vehicle?</label>
             <select {...register('currentLoanStatus')} className="bg-transparent border-b border-brand-blue/20 p-1 text-xs font-serif italic focus:outline-none">
                <option value="none">Negative</option>
                <option value="active">Positive</option>
             </select>
          </div>
          
          <AnimatePresence>
            {currentLoanStatus === 'active' && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-4 pt-4 border-t border-brand-gold/20"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input {...register('currentBank')} placeholder="Lending Institution" className="w-full border-b border-gray-300 bg-transparent py-2 text-xs font-serif italic focus:outline-none" />
                  <input {...register('monthlyEMI')} placeholder="Monthly Installment" className="w-full border-b border-gray-300 bg-transparent py-2 text-xs font-serif italic focus:outline-none" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex flex-col sm:flex-row gap-8 py-4 border-t border-gray-100">
           <div className="space-y-4">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Profile Type</label>
              <div className="flex gap-6">
                 {['job', 'business'].map(type => (
                   <label key={type} className="flex items-center gap-3 cursor-pointer group">
                      <input type="radio" {...register('employmentType')} value={type} className="hidden" />
                      <div className={cn(
                        "h-4 w-4 border-2 flex items-center justify-center transition-all",
                        watch('employmentType') === type ? "border-brand-blue bg-brand-blue" : "border-gray-200"
                      )}>
                         {watch('employmentType') === type && <div className="h-1.5 w-1.5 bg-white" />}
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-widest leading-none mt-0.5">{type}</span>
                   </label>
                 ))}
              </div>
           </div>
           <div className="flex items-center gap-3 self-end sm:pb-1">
              <input type="checkbox" {...register('hasITR')} id="itr" className="h-4 w-4 border-gray-200 text-brand-blue" />
              <label htmlFor="itr" className="text-[11px] font-bold uppercase tracking-widest text-slate-400">IT Retuns Filed</label>
           </div>
        </div>

        <button 
          type="submit"
          disabled={isSubmitting}
          className="w-full h-14 bg-brand-blue text-white text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-slate-800 transition-all shadow-lg hover:translate-y-[-1px] active:translate-y-[1px]"
        >
          {isSubmitting ? "Processing Request..." : "Request Case Evaluation"}
        </button>
      </form>
    </div>
  );
};
