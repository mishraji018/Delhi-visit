import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send } from 'lucide-react';

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, isOpen]);

  const handleSend = async (e) => {
    if (e) e.preventDefault();
    if (!input.trim()) return;
    
    const userMessage = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    try {
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            {
              role: "system",
              content: "You are an expert Delhi travel guide. Answer only Delhi-related travel questions — places, food, metro, culture, hidden gems, best times to visit. Keep answers short, friendly, and in Hinglish (mix of Hindi and English)."
            },
            ...messages.map(m => ({
              role: m.role === 'assistant' ? 'assistant' : 'user',
              content: m.content
            })),
            { role: "user", content: input }
          ],
          temperature: 0.7
        })
      });

      const data = await response.json();
      
      if (data.choices && data.choices.length > 0) {
        setMessages((prev) => [...prev, { role: "assistant", content: data.choices[0].message.content }]);
      } else {
        setMessages((prev) => [...prev, { role: "assistant", content: "Arey yaar, kuch samajh nahi aaya. Phir se try karo!" }]);
      }
    } catch (error) {
      console.error(error);
      setMessages((prev) => [...prev, { role: "assistant", content: "Connection mein dikkat hai. Thodi der baad try karna!" }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      <div className="pb-24" />
      
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-[2000] flex flex-col justify-end animate-fade-in backdrop-blur-sm"
          onClick={(e) => { if (e.target === e.currentTarget) setIsOpen(false); }}
        >
          <div className="bg-surface rounded-t-3xl border-t border-white/10 h-[75vh] flex flex-col animate-slide-up w-full max-w-3xl mx-auto shadow-2xl">
            {/* Header */}
            <div className="flex justify-between items-center p-5 border-b border-white/10 bg-surface/50 backdrop-blur-md rounded-t-3xl">
              <div className="flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-accent drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                <h3 className="m-0 text-white text-lg font-bold">Delhi AI Guide</h3>
              </div>
              <button 
                className="bg-transparent border-none text-slate-400 hover:text-white transition-colors cursor-pointer p-1"
                onClick={() => setIsOpen(false)}
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4">
              {messages.length === 0 && (
                <div className="text-center my-auto">
                  <p className="text-white text-lg font-semibold mb-2">Kaho, kya dikhau Dilli mein?</p>
                  <p className="text-slate-400 text-sm m-0">Places, food, routes ya hidden gems...</p>
                </div>
              )}
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`
                    px-4 py-3 max-w-[85%] text-[15px] leading-relaxed shadow-sm
                    ${m.role === 'user' 
                      ? 'bg-accent text-white rounded-2xl rounded-br-sm font-medium' 
                      : 'bg-surfaceHighlight border border-white/5 text-slate-100 rounded-2xl rounded-bl-sm'}
                  `}>
                    {m.content}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-surfaceHighlight border border-white/5 text-slate-300 px-4 py-3 rounded-2xl rounded-bl-sm max-w-[80%] text-[15px]">
                    <span className="italic text-sm animate-pulse">typing...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form 
              className="p-4 border-t border-white/10 flex gap-3 items-center bg-surface/80 backdrop-blur-md"
              onSubmit={handleSend}
            >
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Message Dilli AI Guide..."
                className="flex-1 bg-surfaceHighlight border border-white/10 focus:border-accent/50 rounded-full px-5 py-3.5 text-white text-[15px] outline-none transition-all shadow-inner focus:shadow-[0_0_15px_rgba(16,185,129,0.15)]"
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                autoFocus
              />
              <button 
                type="submit" 
                disabled={!input.trim()}
                className="bg-accent hover:bg-emerald-400 disabled:opacity-50 disabled:hover:bg-accent text-white border-none rounded-full w-12 h-12 flex items-center justify-center cursor-pointer transition-all shadow-lg active:scale-95 flex-shrink-0"
              >
                <Send className="w-5 h-5 -ml-0.5" />
              </button>
            </form>
          </div>
        </div>
      )}

      {!isOpen && (
        <div className="fixed bottom-6 left-0 right-0 w-full flex justify-center z-[1000] pointer-events-none px-4">
          <div 
            className={`
              glass flex items-center p-2 pl-4 cursor-pointer transition-all duration-300 pointer-events-auto w-full max-w-xl group hover:scale-[1.02]
              ${isFocused ? 'shadow-[0_0_20px_rgba(16,185,129,0.3)] border-accent/50' : 'hover:shadow-[0_8px_30px_rgba(0,0,0,0.5)] border-white/10'}
            `}
            style={{ borderRadius: '9999px' }}
            onClick={() => setIsOpen(true)}
          >
            <div className="mr-3 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-accent drop-shadow-[0_0_8px_rgba(16,185,129,0.8)] group-hover:animate-pulse" />
            </div>
            <input 
              type="text"
              placeholder="Delhi ke baare mein kuch bhi pucho..."
              className="flex-1 bg-transparent border-none text-white text-[15px] outline-none cursor-pointer placeholder:text-slate-400"
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              readOnly
            />
            <button className="bg-accent/10 hover:bg-accent/20 text-accent border-none flex items-center justify-center p-2.5 rounded-full cursor-pointer transition-colors">
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}