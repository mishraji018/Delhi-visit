import React, { useState } from 'react'
import { Sparkles, Clock, Map, Navigation, RefreshCw, Wallet } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
// Removed Google SDK import as we're switching to Groq fetch.

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;

const AIPlanner = ({ landmarks = [] }) => {
  const [step, setStep] = useState(1)
  const [plan, setPlan] = useState(null)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    days: '5-6 Hours',
    budget: 'Medium',
    interests: 'History'
  })

  const generatePlan = async (interest) => {
    setLoading(true)
    setStep(4)
    
    if (!GROQ_API_KEY) {
      setTimeout(() => {
        setPlan({
          title: "Mock Plan (Missing API Key)",
          description: "Please add your Groq API Key in .env file.",
          itinerary: [
             { day: "Day 1", places: ["Red Fort", "India Gate"], activity: "Morning history tour, evening sunset." }
          ]
        })
        setLoading(false)
        setStep(5)
      }, 2000)
      return;
    }

    try {
      const availableLandmarks = landmarks.map(l => l.name).join(', ');

      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${GROQ_API_KEY}`
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            {
              role: "system",
              content: "You are an expert Delhi trip planner. Always respond with a raw JSON object."
            },
            {
              role: "user",
              content: `
                Create a detailed itinerary based on:
                - Duration: ${formData.days}
                - Budget: ${formData.budget}
                - Interests: ${interest}
                
                Important Rules:
                1. You MUST ONLY suggest places from this list of available landmarks: ${availableLandmarks}. Do not suggest any other places for sightseeing.
                2. If the user selected a short duration like "5-6 Hours", you MUST pick places that are extremely close to each other (paas-paas wale jagah).
                3. Provide the response as a raw JSON object with this exact structure:
                {
                  "title": "A catchy title",
                  "description": "Short upbeat overview in Hinglish",
                  "itinerary": [
                    {
                      "day": "Day 1",
                      "places": ["Exact Name from list 1", "Exact Name from list 2"],
                      "activity": "Short engaging description."
                    }
                  ]
                }
              `
            }
          ],
          response_format: { type: "json_object" },
          temperature: 0.7
        })
      });

      if (!response.ok) throw new Error("Groq API error");
      const data = await response.json();
      let responseText = data.choices[0].message.content.trim();
      
      const generatedPlan = JSON.parse(responseText);
      setPlan(generatedPlan);
    } catch (error) {
      console.error("Groq Error:", error);
      setPlan({
        title: "Oops! Error generating plan",
        description: "Kuch problem aayi AI se connect karne mein. Kripya thodi der mein try karein.",
        itinerary: []
      });
    } finally {
      setLoading(false);
      setStep(5);
    }
  }

  // A helper function to map place name to its image from the landmarks prop
  const getLandmarkImage = (placeName) => {
    const found = landmarks.find(l => l.name.toLowerCase() === placeName.toLowerCase());
    return found ? found.image : null;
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
            <p className="text-slate-400 mb-8 text-lg">Kitne din ka trip plan hai?</p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {['5-6 Hours', '1 Day', '2 Days', 'Weekend'].map(t => (
                <button 
                  key={t}
                  onClick={() => { setFormData({...formData, days: t}); setStep(2); }}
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
            <p className="text-slate-400 mb-8 text-lg">Aapka budget kaisa hai?</p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {['Backpacker', 'Medium', 'Luxury', 'No Limit'].map(b => (
                <button 
                  key={b}
                  onClick={() => { setFormData({...formData, budget: b}); setStep(3); }}
                  className="glass p-6 rounded-3xl border border-white/5 hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all group"
                >
                  <Wallet className="w-6 h-6 mb-3 mx-auto text-emerald-400 group-hover:scale-110 transition-transform" />
                  <span className="font-bold text-sm">{b}</span>
                </button>
              ))}
            </div>
            <button className="text-slate-500 text-xs font-bold uppercase tracking-widest hover:text-white transition-colors" onClick={() => setStep(1)}>
               ← Din badlo
            </button>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div 
            key="step3"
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
                  className="glass p-6 rounded-3xl border border-white/5 hover:border-purple-500/50 hover:bg-purple-500/5 transition-all group"
                >
                  <Map className="w-6 h-6 mb-3 mx-auto text-purple-400 group-hover:scale-110 transition-transform" />
                  <span className="font-bold text-sm">{i}</span>
                </button>
              ))}
            </div>
            <button className="text-slate-500 text-xs font-bold uppercase tracking-widest hover:text-white transition-colors" onClick={() => setStep(2)}>
               ← Budget badlo
            </button>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div 
            key="loading"
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="text-center py-20 relative z-10"
          >
            <div className="w-16 h-16 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin mx-auto mb-8" />
            <p className="text-xl font-black animate-pulse">Dilli ka sabse best rasta nikaal rahe hain...</p>
            <p className="text-slate-500 text-sm mt-2 font-medium">Gemini AI magic in progress...</p>
          </motion.div>
        )}

        {step === 5 && plan && (
          <motion.div 
            key="result"
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }} 
            className="text-center relative z-10 max-h-[600px] overflow-y-auto pr-2"
          >
            <div className="bg-indigo-500/10 p-8 rounded-[32px] border border-indigo-500/30 mb-8 shadow-inner">
               <div className="flex items-center justify-center gap-2 text-indigo-400 font-black text-xs uppercase tracking-[0.2em] mb-4">
                  <Navigation className="w-3 h-3" /> Aapka {formData.days} ka Safar
               </div>
               <h3 className="text-2xl font-black mb-2">{plan.title}</h3>
               <p className="text-slate-300 italic text-sm px-4 mb-6">{plan.description}</p>
               
               <div className="space-y-6 text-left">
                  {plan.itinerary?.map((dayPlan, idx) => (
                    <div key={idx} className="bg-white/5 rounded-2xl p-5 border border-white/10">
                      <h4 className="text-lg font-bold text-indigo-300 mb-2">{dayPlan.day}</h4>
                      <p className="text-sm text-slate-300 mb-4">{dayPlan.activity}</p>
                      
                      <div className="flex flex-wrap gap-3">
                        {dayPlan.places?.map((place, pIdx) => {
                          const imgUrl = getLandmarkImage(place);
                          return (
                            <div key={pIdx} className="w-24 shrink-0 flex flex-col gap-2 rounded-xl overflow-hidden bg-black/40 group relative">
                              {imgUrl ? (
                                <img src={imgUrl} alt={place} className="w-full h-16 object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                              ) : (
                                <div className="w-full h-16 bg-slate-800 flex items-center justify-center">
                                  <Map className="w-6 h-6 text-slate-600" />
                                </div>
                              )}
                              <span className="text-[10px] font-bold text-center px-1 pb-2 truncate" title={place}>{place}</span>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  ))}
               </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 sticky bottom-0 bg-[#0f172a]/80 backdrop-blur-md pt-4">
              <button 
                className="btn-water flex-1 justify-center py-4 text-sm"
                onClick={() => setStep(1)}
              >
                <RefreshCw className="w-4 h-4 mr-2" /> Phir se plan karo
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default AIPlanner
