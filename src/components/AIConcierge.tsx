import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, X, ArrowUpRight } from 'lucide-react';
import { properties } from '../data/sampleData';
import type { Property } from '../data/sampleData';
import PropertyCard from './PropertyCard';

interface Message {
  id: number;
  type: 'user' | 'ai';
  content: string;
  properties?: Property[];
  actions?: { label: string; action: string }[];
}

interface AIConciergeProps {
  onPropertyClick: (property: Property) => void;
  onOpenEmiCalculator?: () => void;
  isOpen?: boolean;
  onOpen?: () => void;
  onClose?: () => void;
}

export default function AIConcierge({
  onPropertyClick,
  onOpenEmiCalculator,
  isOpen: controlledIsOpen,
  onOpen,
  onClose,
}: AIConciergeProps) {
  const [localIsOpen, setLocalIsOpen] = useState(false);
  const isOpen = controlledIsOpen !== undefined ? controlledIsOpen : localIsOpen;
  
  const setIsOpenState = (val: boolean) => {
    if (val) {
      if (onOpen) onOpen();
      else setLocalIsOpen(true);
    } else {
      if (onClose) onClose();
      else setLocalIsOpen(false);
    }
  };
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      type: 'ai',
      content: "Welcome to Auren Estates. I'm your personal property concierge. I can help you: find properties, book site visits, estimate EMI, connect with a sales advisor, or answer any questions you have.",
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const parseQuery = (query: string) => {
    const queryLower = query.toLowerCase();
    let filtered = [...properties];

    // Extract BHK
    const bhkMatch = queryLower.match(/(\d+)\s*bhk/);
    if (bhkMatch) {
      const bhk = `${bhkMatch[1]} BHK`;
      filtered = filtered.filter((p) => p.bhk === bhk || p.bhk === `${bhkMatch[1]}+ BHK`);
    }

    // Extract type
    if (queryLower.includes('villa')) {
      filtered = filtered.filter((p) => p.type === 'Villa');
    } else if (queryLower.includes('apartment') || queryLower.includes('flat')) {
      filtered = filtered.filter((p) => p.type === 'Apartment');
    } else if (queryLower.includes('plot') || queryLower.includes('land')) {
      filtered = filtered.filter((p) => p.type === 'Plot');
    }

    // Extract location
    const locations = ['kochi', 'trivandrum', 'kottayam', 'thrissur', 'calicut', 'alappuzha'];
    for (const loc of locations) {
      if (queryLower.includes(loc)) {
        filtered = filtered.filter((p) => p.location.toLowerCase().includes(loc));
        break;
      }
    }

    // Extract budget
    const crMatch = queryLower.match(/(\d+(?:\.\d+)?)\s*cr/i);
    const lakhMatch = queryLower.match(/(\d+(?:\.\d+)?)\s*(?:lakh|l)/i);

    if (crMatch) {
      const maxBudget = parseFloat(crMatch[1]) * 10000000;
      filtered = filtered.filter((p) => p.price <= maxBudget);
    } else if (lakhMatch) {
      const maxBudget = parseFloat(lakhMatch[1]) * 100000;
      filtered = filtered.filter((p) => p.price <= maxBudget);
    }

    return filtered.slice(0, 3);
  };

  const handleResponse = async (userText: string) => {
    setIsTyping(true);

    // Simulate luxury concierge response time
    await new Promise((resolve) => setTimeout(resolve, 1200));

    const lowerText = userText.toLowerCase();
    let aiContent = '';
    let matchedProps: Property[] = [];

    if (lowerText.includes('find properties') || lowerText.includes('portfolio') || lowerText.includes('villa') || lowerText.includes('apartment') || lowerText.includes('plot')) {
      matchedProps = parseQuery(userText);
      if (matchedProps.length === 0) {
        aiContent = "I searched our premium collection but couldn't find properties matching those parameters. Here are a few featured estates from our collection that might interest you:";
        matchedProps = properties.slice(0, 2);
      } else {
        aiContent = `I have curated the following properties matching your preference:`;
      }
    } else if (lowerText.includes('visit') || lowerText.includes('book')) {
      aiContent = "Certainly. I can assist in organizing a private, chauffeured site visit to any of our estates. Please fill out the Booking Form on our homepage, or let me know your preferred contact number and our advisor will coordinate with you.";
    } else if (lowerText.includes('emi') || lowerText.includes('calculator') || lowerText.includes('finance')) {
      aiContent = "I am opening our custom EMI Calculator tool for you right now so you can estimate installments directly. Let me know if you need assistance with loan down payments or connecting with advisor banks.";
      if (onOpenEmiCalculator) {
        setTimeout(onOpenEmiCalculator, 800);
      }
    } else if (lowerText.includes('speak') || lowerText.includes('advisor') || lowerText.includes('contact') || lowerText.includes('phone') || lowerText.includes('call')) {
      aiContent = "Of course. You can reach our relationship team directly at +91 123 456 7890. You can also leave your phone number here, and a senior property consultant will call you shortly.";
    } else {
      aiContent = "Thank you for contacting the Auren Estates Concierge. I've noted your request. To help you better, would you like to search our exclusive properties or schedule a private tour?";
    }

    const aiMessage: Message = {
      id: messages.length + 2,
      type: 'ai',
      content: aiContent,
      properties: matchedProps,
    };

    setMessages((prev) => [...prev, aiMessage]);
    setIsTyping(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input;
    const userMessage: Message = {
      id: messages.length + 1,
      type: 'user',
      content: userText,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    handleResponse(userText);
  };

  const handleQuickAction = (actionLabel: string) => {
    if (actionLabel.includes('EMI Calculator') && onOpenEmiCalculator) {
      onOpenEmiCalculator();
      return;
    }
    const userMessage: Message = {
      id: messages.length + 1,
      type: 'user',
      content: actionLabel,
    };
    setMessages((prev) => [...prev, userMessage]);
    handleResponse(actionLabel);
  };

  return (
    <>
      {/* Floating Concierge Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            whileHover={{ y: -2 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIsOpenState(true)}
             className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 flex items-center justify-between px-5 py-3 w-[228px] h-[58px] rounded-2xl text-left border cursor-pointer select-none group"
            style={{
              background: 'rgba(18, 18, 18, 0.64)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              borderColor: 'rgba(212, 175, 55, 0.25)',
              boxShadow: '0 14px 38px -18px rgba(0, 0, 0, 0.75)',
            }}
          >
            {/* Left side: luxury icon */}
            <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-gold-500/10 text-gold-400 group-hover:bg-gold-500/20 group-hover:text-gold-300 transition-all duration-300">
              <Sparkles className="w-3.5 h-3.5" />
            </div>

            {/* Right side text */}
            <div className="flex flex-col flex-1 pl-3">
              <span className="font-display text-[12px] font-semibold tracking-wider text-gold-400 group-hover:text-gold-300 transition-colors whitespace-nowrap">
                Property Concierge
              </span>
              <span className="font-body text-[9px] text-ivory-100/60 uppercase tracking-widest mt-0.5 whitespace-nowrap">
                We’re here to help
              </span>
            </div>

            {/* Subtle Arrow */}
            <motion.div
              className="text-gold-500/60 group-hover:text-gold-400 transition-colors"
              whileHover={{ x: 4 }}
            >
              <ArrowUpRight className="w-4 h-4" />
            </motion.div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-[32px] right-[32px] z-50 w-[380px] max-w-[calc(100vw-64px)] h-[560px] max-h-[calc(100vh-64px)] flex flex-col rounded-[22px] border overflow-hidden"
            style={{
              background: 'rgba(18, 18, 18, 0.85)',
              backdropFilter: 'blur(30px)',
              WebkitBackdropFilter: 'blur(30px)',
              borderColor: 'rgba(212, 175, 55, 0.25)',
              boxShadow: '0 20px 50px -15px rgba(0, 0, 0, 0.7)',
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-ivory-400/10">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-gold-500/10 rounded-lg flex items-center justify-center text-gold-400">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-[15px] font-medium tracking-wide text-ivory-50">
                    Auren Property Concierge
                  </h3>
                  <p className="font-body text-[11px] text-ivory-400/70">
                    Helping you find your perfect property.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpenState(false)}
                className="w-8 h-8 rounded-full border border-ivory-400/10 hover:border-gold-500/40 hover:text-gold-400 flex items-center justify-center text-ivory-400 transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 hide-scrollbar">
              <AnimatePresence>
                {messages.map((message) => (
                  <div key={message.id} className="space-y-3">
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[85%] ${
                          message.type === 'user'
                            ? 'bg-gold-500/10 border border-gold-500/30 text-gold-300 rounded-[18px] rounded-br-[4px]'
                            : 'bg-charcoal-900/60 border border-ivory-400/10 text-ivory-200 rounded-[18px] rounded-bl-[4px]'
                        } px-4 py-3.5`}
                      >
                        <p className="font-body text-sm leading-relaxed">{message.content}</p>
                      </div>
                    </motion.div>

                    {/* If message has matched properties, render property previews */}
                    {message.properties && message.properties.length > 0 && (
                      <div className="space-y-3 pt-2">
                        {message.properties.map((property, idx) => (
                          <motion.div
                            key={`prop-${idx}`}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="scale-95 origin-left"
                          >
                            <PropertyCard
                              property={property}
                              index={idx}
                              onClick={() => onPropertyClick(property)}
                            />
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </AnimatePresence>

              {/* Typing indicator */}
              {isTyping && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center">
                  <div className="bg-charcoal-900/60 border border-ivory-400/10 rounded-[18px] rounded-bl-[4px] px-5 py-3.5">
                    <div className="flex gap-1.5">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          animate={{ opacity: [0.4, 1, 0.4] }}
                          transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                          className="w-1.5 h-1.5 bg-gold-400 rounded-full"
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Action Buttons */}
            {messages.length === 1 && !isTyping && (
              <div className="px-6 pb-2 grid grid-cols-2 gap-2">
                <button
                  onClick={() => handleQuickAction('🏡 Find Properties')}
                  className="flex items-center justify-start gap-2 px-3 py-2 bg-charcoal-900/40 hover:bg-gold-500/10 border border-ivory-400/10 hover:border-gold-500/30 rounded-xl text-left text-ivory-200 text-xs font-body transition-all"
                >
                  <span>🏡</span>
                  <span className="truncate">Find Properties</span>
                </button>
                <button
                  onClick={() => handleQuickAction('📅 Book Site Visit')}
                  className="flex items-center justify-start gap-2 px-3 py-2 bg-charcoal-900/40 hover:bg-gold-500/10 border border-ivory-400/10 hover:border-gold-500/30 rounded-xl text-left text-ivory-200 text-xs font-body transition-all"
                >
                  <span>📅</span>
                  <span className="truncate">Book Site Visit</span>
                </button>
                <button
                  onClick={() => handleQuickAction('💰 EMI Calculator')}
                  className="flex items-center justify-start gap-2 px-3 py-2 bg-charcoal-900/40 hover:bg-gold-500/10 border border-ivory-400/10 hover:border-gold-500/30 rounded-xl text-left text-ivory-200 text-xs font-body transition-all"
                >
                  <span>💰</span>
                  <span className="truncate">EMI Calculator</span>
                </button>
                <button
                  onClick={() => handleQuickAction('📞 Speak to an Advisor')}
                  className="flex items-center justify-start gap-2 px-3 py-2 bg-charcoal-900/40 hover:bg-gold-500/10 border border-ivory-400/10 hover:border-gold-500/30 rounded-xl text-left text-ivory-200 text-xs font-body transition-all"
                >
                  <span>📞</span>
                  <span className="truncate">Speak to Advisor</span>
                </button>
              </div>
            )}

            {/* Input form */}
            <form onSubmit={handleSubmit} className="p-4 border-t border-ivory-400/10 flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything about our properties..."
                className="flex-1 bg-charcoal-900/40 border border-ivory-400/10 rounded-xl px-4 py-3 text-ivory-100 placeholder:text-ivory-400/40 focus:outline-none focus:border-gold-500/30 transition-all font-body text-xs"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                className="w-10 h-10 flex items-center justify-center bg-gold-500 hover:bg-gold-400 text-matte-black rounded-xl disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
