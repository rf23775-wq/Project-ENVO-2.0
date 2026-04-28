import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Image as ImageIcon, MessageSquareText, ArrowLeft, Loader2, RefreshCcw } from 'lucide-react';
import { generateCaption, generateImage, Message } from '../services/gemini';

interface ChatInterfaceProps {
  type: 'caption' | 'image';
  onBack: () => void;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ type, onBack }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setError(null);
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      if (type === 'caption') {
        const result = await generateCaption(userMsg);
        setMessages(prev => [...prev, { role: 'model', content: result }]);
      } else {
        const result = await generateImage(userMsg);
        if (result.imageUrl) {
          setMessages(prev => [...prev, { 
            role: 'model', 
            content: result.text || 'Narito ang iyong image:',
            image: result.imageUrl 
          }]);
        } else {
          setMessages(prev => [...prev, { role: 'model', content: result.text || 'Walang image generated, try ulit' }]);
        }
      }
    } catch (err) {
      console.error(err);
      setError('May error na naganap. Subukan muli mamaya.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[80vh] max-w-4xl mx-auto w-full bg-[#111] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
      {/* Thread Header */}
      <div className="p-5 border-b border-white/10 flex items-center justify-between bg-black/20">
        <button 
          onClick={onBack}
          className="p-2 hover:bg-white/5 rounded-full transition-colors flex items-center gap-2 text-white/40 hover:text-white"
        >
          <ArrowLeft size={18} />
          <span className="text-xs font-bold uppercase tracking-widest">Back</span>
        </button>
        <div className="flex items-center gap-3">
          {type === 'caption' ? <MessageSquareText size={16} className="text-[#D4AF37]" /> : <ImageIcon size={16} className="text-[#D4AF37]" />}
          <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/60">
            {type === 'caption' ? 'Caption' : 'Image'} Generator
          </h2>
        </div>
        <div className="w-20" /> {/* Spacer */}
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-8 space-y-8 scroll-smooth bg-[#050505]"
      >
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center opacity-20 gap-6">
             {type === 'caption' ? (
               <MessageSquareText size={64} strokeWidth={1} />
             ) : (
               <ImageIcon size={64} strokeWidth={1} />
             )}
             <p className="text-sm font-light tracking-wide uppercase">
               Ready for your blueprint
             </p>
          </div>
        )}

        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div 
                className={`max-w-[85%] p-5 rounded-2xl ${
                  msg.role === 'user' 
                    ? 'bg-[#D4AF37] text-black font-semibold shadow-lg shadow-[#D4AF37]/10' 
                    : 'bg-[#1a1a1a] border border-white/5 text-white/80'
                }`}
              >
                <p className="whitespace-pre-wrap leading-relaxed text-[15px]">
                  {msg.content}
                </p>
                {msg.image && (
                  <div className="mt-5 rounded-xl overflow-hidden border border-white/10">
                    <img 
                      src={msg.image} 
                      alt="Generated" 
                      className="w-full h-auto" 
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isLoading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <div className="bg-[#1a1a1a] border border-white/5 p-4 rounded-xl flex items-center gap-3">
              <Loader2 className="animate-spin text-[#D4AF37]" size={16} />
              <span className="text-[11px] uppercase tracking-widest text-white/40 font-bold">Processing</span>
            </div>
          </motion.div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-6 bg-[#111] border-t border-white/10">
        <div className="relative flex items-center gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={type === 'caption' ? "I-type ang iyong paksa..." : "I-describe ang image..."}
            className="flex-1 bg-black/40 border border-white/10 rounded-xl py-4 px-6 text-white placeholder:text-white/20 focus:outline-none focus:border-[#D4AF37]/50 transition-all font-light"
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="p-4 bg-[#D4AF37] text-black rounded-xl hover:bg-[#F9E79F] transition-all disabled:opacity-30 disabled:grayscale shadow-lg shadow-[#D4AF37]/5"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};
