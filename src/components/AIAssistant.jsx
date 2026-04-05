import React, { useState, useEffect, useRef } from 'react'
import { MessageSquare, Send, X, Bot, User, Sparkles } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { GoogleGenerativeAI } from "@google/generative-ai"

// ⚠️ PASTE YOUR GOOGLE AI STUDIO API KEY HERE
// Get it free from: https://aistudio.google.com/
// const GEMINI_API_KEY = "AIzaSyAgxNTXbLeNwz0WEC9f5sW7kDWYb5BcSAs"

const knowledgeBase = {
  greetings: ["hi", "hello", "namaste", "hey", "hola", "namaskar"],
  costs: ["cost", "price", "budget", "money", "how much", "kharch", "paisa"],
  places: ["place", "visit", "see", "landmark", "attraction", "humayun", "jama masjid", "lodhi", "haus khas", "jantar mantar", "dilli haat", "red fort", "india gate", "jagah"],
  temples: ["temple", "spiritual", "god", "worship", "peace", "akshardham", "lotus", "mandir"],
  food: ["food", "eat", "hungry", "restaurant", "street food", "dilli haat", "paratha", "momos", "khana"],
  transport: ["metro", "auto", "taxi", "bus", "travel", "cab", "rasta"]
}

const responses = {
  greetings: "Namaste! Main aapka Delhi Elite AI Guide hoon. Bataiye, aaj kahan ghumne ka plan hai?",
  costs: "Delhi har budget ke liye fit hai! ₹1,500/day se lekar ₹20,000+ tak ke elite options hain. Aap mera 'Safarnama' check karein, wahan budget ka pura haal mil jayega!",
  places: "Delhi ki har gali ek kahani hai. History ke liye Red Fort, chill karne ke liye Haus Khans, aur sunset ke liye India Gate best hain. Kuch specific janna hai?",
  temples: "Sukoon chahiye toh Lotus Temple jayein, aur agar grand architecture dekhna hai toh Akshardham bilkul miss mat karna.",
  food: "Chandni Chowk ke paranthe aur momos dilli ki jaan hain! Agar sab kuch ek jagah chahiye toh Dilli Haat zaroor jayein.",
  transport: "Delhi Metro sabse best aur fast hai. Agar premium feel chahiye toh Uber Premier ya private car book kar sakte hain.",
  default: "Main abhi Dilli ke har kone ke baare mein seekh raha hoon! Aap mujhse khana, budget, ya ghumne ki jagaho ke baare mein puch sakte hain."
}

const AIAssistant = ({ landmarks = [], isOpen: externalOpen, setIsOpen: setExternalOpen }) => {
  const [internalOpen, setInternalOpen] = useState(false)
  const isOpen = externalOpen !== undefined ? externalOpen : internalOpen
  const setIsOpen = setExternalOpen !== undefined ? setExternalOpen : setInternalOpen
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('delhi_chat')
    return saved ? JSON.parse(saved) : [{ role: 'bot', text: responses.greetings }]
  })
  const endOfMessagesRef = useRef(null)

  useEffect(() => {
    localStorage.setItem('delhi_chat', JSON.stringify(messages))
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const generateGeminiResponse = async (userQuery) => {
    if (!GEMINI_API_KEY || GEMINI_API_KEY === "PASTE_YOUR_KEY_HERE") {
      return null // Fallback to local logic
    }

    try {
      const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

      const contextData = landmarks.map(l => ({
        name: l.name,
        metro: l.metro,
        route: l.details?.metroRoute?.detail,
        exit: l.details?.metroRoute?.exit,
        line: l.details?.metroRoute?.line
      }));

      const prompt = `
        System Instructions:
        You are 'Aapka AI Guide', a premium, friendly, and street-smart Delhi travel assistant.
        Speak in conversational Hinglish (Hindi + English). 
        You have direct knowledge of these 16 landmarks in Delhi: ${JSON.stringify(contextData)}.
        
        Rules:
        1. If someone asks for a route to a landmark, use the exact 'metro' and 'route' info from the data provided.
        2. Be helpful, specific, and "Dilliwala" (e.g., mention shared autos, rickshaw rates).
        3. If the user asks about something outside Delhi or generic, answer politely as a guide.
        4. Keep responses punchy and short (within 3-4 lines).
        
        User Query: "${userQuery}"
      `;

      const result = await model.generateContent(prompt);
      return result.response.text();
    } catch (error) {
      console.error("Gemini Error:", error);
      return null;
    }
  }

  const handleSend = async () => {
    if (!input.trim()) return

    const userText = input
    const userMessage = { role: 'user', text: userText }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    // Try Gemini First
    const aiResponse = await generateGeminiResponse(userText)

    if (aiResponse) {
      setMessages(prev => [...prev, { role: 'bot', text: aiResponse }])
      setIsTyping(false)
    } else {
      // Fallback to Local Logic
      const query = userText.toLowerCase()
      let botResponse = responses.default

      for (const [key, keywords] of Object.entries(knowledgeBase)) {
        if (keywords.some(k => query.includes(k))) {
          botResponse = responses[key]
          break
        }
      }

      setTimeout(() => {
        setMessages(prev => [...prev, { role: 'bot', text: botResponse }])
        setIsTyping(false)
      }, 600)
    }
  }

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="glass w-[350px] h-[550px] rounded-[40px] overflow-hidden flex flex-col mb-6 shadow-2xl border-indigo-500/30"
          >
            {/* Header */}
            <div className="bg-indigo-600 p-6 flex justify-between items-center text-white">
              <div className="flex items-center gap-3">
                <div className="bg-white/20 p-2 rounded-xl">
                  <Bot size={24} />
                </div>
                <div>
                  <h4 className="font-black text-sm uppercase tracking-tight">Aapka AI Guide</h4>
                  <p className="text-[10px] opacity-80 font-bold uppercase tracking-widest">Powered by Gemini</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-2 rounded-xl transition-all">
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-4 rounded-3xl text-sm leading-relaxed ${m.role === 'user' ? 'bg-indigo-500 text-white rounded-tr-none shadow-lg' : 'bg-white/10 text-slate-200 rounded-tl-none border border-white/5'}`}>
                    {m.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/5 px-4 py-2 rounded-2xl animate-pulse text-indigo-400 text-xs font-bold tracking-widest">
                    AI Soch raha hai...
                  </div>
                </div>
              )}
              <div ref={endOfMessagesRef} />
            </div>

            {/* Input */}
            <div className="p-6 bg-white/5 border-t border-white/10 flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Jo bhi puchna hai, pucho..."
                className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-sm focus:outline-none focus:border-indigo-500 transition-all placeholder:text-slate-600 text-white"
              />
              <button 
                onClick={handleSend} 
                disabled={isTyping}
                className={`bg-indigo-500 hover:bg-indigo-600 p-3 rounded-2xl text-white transition-all shadow-lg shadow-indigo-500/20 ${isTyping ? 'opacity-50' : 'opacity-100'}`}
              >
                <Send size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="btn-water !p-5 !rounded-3xl shadow-2xl relative group"
      >
        <div className="absolute -top-1 -right-1 bg-indigo-400 w-3 h-3 rounded-full animate-ping" />
        <MessageSquare size={28} className="group-hover:scale-110 transition-transform" />
      </button>
    </div>
  )
}

export default AIAssistant
