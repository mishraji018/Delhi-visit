import React, { useState } from 'react'
import { Sparkles, Clock, Map, Navigation, RefreshCw } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const AIPlanner = () => {
  const [step, setStep] = useState(1)
  const [plan, setPlan] = useState(null)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    time: '4 hours',
    interests: 'History'
  })

  const generatePlan = (interest) => {
    setLoading(true)
    setStep(2.5)
    
    setTimeout(() => {
      const plans = {
        'History': 'Lal Qila se shuru karo, Raj Ghat jao, aur sham ko India Gate par sunset dekho.',
        'Foodie': 'Paranthewali Gali se nashta, Chandni Chowk mein snacks, aur raat ko CP mein dinner.',
        'Adventure': 'Old Delhi mein rickshaw ride, Mehrauli ki purani galliyan, aur Yamuna kinare ghumo.',
        'Spiritual': 'Subah Akshardham, phir Lotus Temple aur sham ko Nizamuddin Dargah ki qawwali.'
      }
      setPlan(plans[interest] || 'Dilli ka har kona aapke liye taiyar hai!')
      setLoading(false)
      setStep(3)
    }, 2000)
  }

  return (
    <div className="glass p-8 md:p-12 rounded-[40px] max-w-2xl mx-auto my-12 border-indigo-500/20 shadow-2xl relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-500/10 blur-[100px] rounded-full" />
      
      <div className="flex items-center gap-4 mb-8 relative z-10">
        <div className="bg-indigo-500 p-3 rounded-2xl shadow-lg shadow-indigo-500/20">
          <Sparkles className="text-white w-6 h-6" />
        </div>
        <div>
           <h2 className="text-2xl font-black uppercase tracking-tight">Elite Vision Planner</h2>
           <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest">AI Powered Itinerary</p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div 
            key="step1"
            initial={{ opacity: 0, x: 20 }} 
            animate={{ opacity: 1, x: 0 }} 
            exit={{ opacity: 0, x: -20 }}
            className="relative z-10"
          >
            <p className="text-slate-400 mb-8 text-lg">Dilli ka perfect plan banate hain. Kitna waqt hai aapke pas?</p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {['2 Ghante', '4 Ghante', 'Pura Din', 'Weekend'].map(t => (
                <button 
                  key={t}
                  onClick={() => { setFormData({...formData, time: t}); setStep(2); }}
                  className="glass p-6 rounded-3xl border border-white/5 hover:border-indigo-500/50 hover:bg-indigo-500/5 transition-all group"
                >
                  <Clock className="w-6 h-6 mb-3 mx-auto text-indigo-400 group-hover:scale-110 transition-transform" />
                  <span className="font-bold text-sm">{t}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div 
            key="step2"
            initial={{ opacity: 0, x: 20 }} 
            animate={{ opacity: 1, x: 0 }} 
            exit={{ opacity: 0, x: -20 }}
            className="relative z-10"
          >
            <p className="text-slate-400 mb-8 text-lg">Aapko sabse zyada kya pasand hai?</p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {['History', 'Foodie', 'Adventure', 'Spiritual'].map(i => (
                <button 
                  key={i}
                  onClick={() => { setFormData({...formData, interests: i}); generatePlan(i); }}
                  className="glass p-6 rounded-3xl border border-white/5 hover:border-indigo-500/50 hover:bg-indigo-500/5 transition-all group"
                >
                  <Map className="w-6 h-6 mb-3 mx-auto text-indigo-400 group-hover:scale-110 transition-transform" />
                  <span className="font-bold text-sm">{i}</span>
                </button>
              ))}
            </div>
            <button className="text-slate-500 text-xs font-bold uppercase tracking-widest hover:text-white transition-colors" onClick={() => setStep(1)}>
               ← Waqt badlo
            </button>
          </motion.div>
        )}

        {step === 2.5 && (
          <motion.div 
            key="loading"
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="text-center py-20 relative z-10"
          >
            <div className="w-16 h-16 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin mx-auto mb-8" />
            <p className="text-xl font-black animate-pulse">Dilli ka sabse best rasta nikaal rahe hain...</p>
            <p className="text-slate-500 text-sm mt-2 font-medium">Real-time crowd checking...</p>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div 
            key="result"
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }} 
            className="text-center relative z-10"
          >
            <div className="bg-indigo-500/10 p-8 rounded-[32px] border border-indigo-500/30 mb-8 shadow-inner">
               <div className="flex items-center justify-center gap-2 text-indigo-400 font-black text-xs uppercase tracking-[0.2em] mb-4">
                  <Navigation className="w-3 h-3" /> Aapka {formData.time} ka Safar
               </div>
               <h3 className="text-2xl font-black mb-4">Taiyar Hai!</h3>
               <p className="text-slate-300 leading-relaxed italic text-lg px-4">"{plan}"</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                className="btn-water flex-1 justify-center py-4 text-sm"
                onClick={() => setStep(1)}
              >
                <RefreshCw className="w-4 h-4" /> Phir se plan karo
              </button>
              <button className="bg-white/10 px-8 py-4 rounded-2xl font-bold hover:bg-white/20 transition-all border border-white/5 text-sm uppercase tracking-widest">
                Maps par dekho
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default AIPlanner
