import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Bot, User, Sparkles } from 'lucide-react';
import { ai, LOAN_ADVISOR_INSTRUCTIONS } from '../../lib/gemini';
import { cn } from '../../lib/utils';

export const LoanAdvisor: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [messages, setMessages] = React.useState<{ role: 'user' | 'bot'; text: string }[]>([
    { role: 'bot', text: 'Namaste! I am your Uday Autofinance advisor. How can I help you with your car loan today?' }
  ]);
  const [input, setInput] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
            ...messages.map(m => ({ role: m.role === 'user' ? 'user' : 'model', parts: [{ text: m.text }] })),
            { role: 'user', parts: [{ text: userMsg }] }
        ],
        config: {
          systemInstruction: LOAN_ADVISOR_INSTRUCTIONS,
        }
      });

      const botText = response.text || 'I am sorry, I am having trouble connecting. Please try again or fill our lead form.';
      setMessages(prev => [...prev, { role: 'bot', text: botText }]);
    } catch (error) {
      console.error('Advisor Error:', error);
      setMessages(prev => [...prev, { role: 'bot', text: 'Sorry, I am offline. Please call us directly for immediate help.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex h-16 w-16 items-center justify-center rounded-full bg-brand-blue text-white shadow-2xl hover:scale-110 active:scale-95 transition-all"
      >
        <Sparkles size={28} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 flex h-[500px] w-[350px] flex-col overflow-hidden rounded-3xl bg-white shadow-2xl border border-slate-100"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-brand-blue p-4 text-white">
              <div className="flex items-center gap-2">
                <div className="rounded-lg bg-white/20 p-2">
                  <Bot size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-bold tracking-tight uppercase">Loan Advisor</h3>
                  <p className="text-[10px] opacity-80 italic">Powered by Uday Autofinance API</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="rounded-full p-1 hover:bg-white/20">
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-4 p-4 bg-slate-50/50">
              {messages.map((m, i) => (
                <div key={i} className={cn("flex items-end gap-2", m.role === 'user' ? "flex-row-reverse" : "flex-row")}>
                  <div className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white text-xs font-bold",
                    m.role === 'user' ? "bg-brand-gold" : "bg-brand-blue"
                  )}>
                    {m.role === 'user' ? <User size={14} /> : <Bot size={14} />}
                  </div>
                  <div className={cn(
                    "max-w-[80%] rounded-2xl px-4 py-2 text-sm italic font-medium leading-relaxed",
                    m.role === 'user' ? "bg-brand-gold text-white rounded-br-none" : "bg-white text-slate-700 shadow-sm border border-slate-100 rounded-bl-none"
                  )}>
                    {m.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 flex items-center justify-center rounded-full bg-brand-blue text-white">
                    <Bot size={14} />
                  </div>
                  <div className="flex gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-blue animate-bounce" />
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-blue animate-bounce [animation-delay:0.2s]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-blue animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="border-t p-3 bg-white">
              <div className="flex items-center gap-2 rounded-2xl bg-slate-50 px-4 py-1.5 border border-slate-100">
                <input 
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about interest, process..."
                  className="flex-1 bg-transparent py-2 text-sm focus:outline-none"
                />
                <button 
                  onClick={handleSend}
                  disabled={isLoading || !input.trim()}
                  className="text-brand-blue disabled:opacity-30 p-1"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
