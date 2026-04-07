import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Navigation, X, TrainFront, Search, History, Sparkles, Map } from 'lucide-react'

const LandmarkCard = ({ name, story, metro, icon: Icon, mood, image, details }) => {
  const [showDetails, setShowDetails] = React.useState(false)
  const [isRouteOpen, setIsRouteOpen] = React.useState(false)

  // Determine line color purely for visualization
  const getLineColor = (lineString) => {
    if (!lineString) return 'bg-gray-400'
    const lower = lineString.toLowerCase()
    if (lower.includes('yellow')) return 'bg-yellow-400'
    if (lower.includes('blue')) return 'bg-blue-500'
    if (lower.includes('violet')) return 'bg-purple-500'
    if (lower.includes('magenta')) return 'bg-pink-500'
    if (lower.includes('red')) return 'bg-red-500'
    return 'bg-blue-400'
  }

  const lineColor = getLineColor(details?.metroRoute?.line)

  return (
    <>
      <motion.div 
        whileHover={{ y: -6 }}
        className="relative bg-[DEFAULT_BG] hover:shadow-[0_0_20px_rgba(74,106,255,0.4)] hover:border-[#4a6aff] border border-transparent rounded-[24px] overflow-hidden flex flex-col transition-all duration-300"
        style={{ backgroundColor: '#0e1628' }}
      >
        {/* Image Section */}
        <div className="relative h-[170px] w-full overflow-hidden shrink-0">
           <img 
             src={image} 
             alt={name} 
             className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-[#0e1628] to-transparent opacity-80" />
           
           {/* Glassmorphism Badge */}
           <div className="absolute top-3 right-3 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/20 shadow-xl flex items-center gap-1">
             <Icon className="w-3 h-3 text-[#f0e8d5]" />
             <span className="text-[10px] font-bold text-[#f0e8d5] tracking-widest uppercase">{mood}</span>
           </div>
        </div>
        
        {/* Card Content */}
        <div className="p-5 flex flex-col flex-grow">
          <h3 className="playfair text-2xl font-bold mb-2 transition-colors" style={{ color: '#f0e8d5' }}>
            {name}
          </h3>
          
          <p className="text-[#a0abc0] text-xs leading-relaxed italic mb-5 line-clamp-2">
            {story}
          </p>

          <div className="mt-auto flex gap-3">
            <button 
              onClick={() => setShowDetails(true)}
              className="flex-1 py-2.5 rounded-xl border border-[#4a6aff]/30 bg-[#4a6aff]/10 text-xs font-bold text-[#4a6aff] tracking-wider uppercase hover:bg-[#4a6aff] hover:text-white transition-all"
            >
               Kahani
            </button>
            <button 
              onClick={() => setIsRouteOpen(!isRouteOpen)}
              className={`flex-1 py-2.5 rounded-xl border text-xs font-bold tracking-wider uppercase transition-all flex items-center justify-center gap-1 ${
                 isRouteOpen 
                   ? 'border-[#4a6aff] bg-[#4a6aff] text-white' 
                   : 'border-white/10 bg-transparent text-slate-300 hover:bg-white/5'
              }`}
            >
               <MapPin className="w-3.5 h-3.5" /> Route
            </button>
          </div>
        </div>

        {/* Collapsed Metro Route Panel */}
        <AnimatePresence>
          {isRouteOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden bg-[#0a1120] border-t border-white/5"
            >
              <div className="p-5 space-y-4">
                {/* Station Info */}
                <div className="flex items-center gap-3 bg-[#0e1628] p-3 rounded-xl border border-white/5">
                  <div className={`w-3 h-3 rounded-full shadow-[0_0_10px_currentColor] ${lineColor}`} />
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">{details?.metroRoute?.station || metro}</h4>
                    <p className="text-[10px] text-slate-400">Exit: {details?.metroRoute?.exit || 'Any Gate'}</p>
                  </div>
                </div>

                {/* Step-by-step from Ghaziabad */}
                <div className="relative pl-6 space-y-4 before:absolute before:left-[9px] before:top-2 before:bottom-2 before:w-[2px] before:bg-white/10">
                   <div className="relative">
                      <div className="absolute -left-[23px] top-1 w-2 h-2 rounded-full bg-red-500 border border-[#0a1120]" />
                      <p className="text-[11px] text-slate-300"><span className="text-red-400 font-bold">Ghaziabad</span> (Red Line) board karein.</p>
                   </div>
                   <div className="relative">
                      <div className="absolute -left-[23px] top-1 w-2 h-2 rounded-full bg-slate-400 border border-[#0a1120]" />
                      <p className="text-[11px] text-slate-300">Change lines appropriately to reach <span className="text-[#4a6aff] font-bold">{details?.metroRoute?.station || metro}</span>.</p>
                   </div>
                   <div className="relative">
                      <div className="absolute -left-[23px] top-1 w-2 h-2 rounded-full bg-emerald-400 border border-[#0a1120] shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
                      <p className="text-[11px] text-emerald-300 font-medium">Walk {details?.metroRoute?.detail || "saamne hi destination hai."}</p>
                   </div>
                </div>

                {/* Pro Tip */}
                {details?.tip && (
                  <div className="border-l-2 border-[#4a6aff] pl-3 py-1 mt-2">
                    <p className="text-[10px] font-bold text-[#4a6aff] uppercase tracking-widest mb-1">Local Pro Tip</p>
                    <p className="text-xs text-slate-400 italic">"{details.tip}"</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Detail Modal (Kahani only) */}
      <AnimatePresence>
        {showDetails && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-[#080d1a]/90 backdrop-blur-md"
            onClick={() => setShowDetails(false)}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              className="bg-[#0e1628] max-w-2xl w-full max-h-[85vh] overflow-hidden rounded-[32px] flex flex-col relative border border-[#4a6aff]/30 shadow-[0_0_50px_rgba(74,106,255,0.15)]"
              onClick={e => e.stopPropagation()}
            >
              <div className="p-8 pb-6 flex justify-between items-start">
                <div className="flex items-center gap-4">
                   <div className="bg-[#4a6aff]/20 text-[#4a6aff] p-3 rounded-2xl">
                      <Icon className="w-8 h-8" />
                   </div>
                   <div>
                      <h2 className="playfair text-4xl font-black text-[#f0e8d5]">{name}</h2>
                      <div className="flex items-center gap-2 text-[#4a6aff] text-xs mt-2 font-bold tracking-widest uppercase">
                        <History className="w-3.5 h-3.5" />
                        <span>Landmark ki Kahani</span>
                      </div>
                   </div>
                </div>
                <button 
                  onClick={() => setShowDetails(false)}
                  className="bg-white/5 p-2.5 rounded-full hover:bg-white/10 hover:text-red-400 transition-all text-slate-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-8 pt-2 overflow-y-auto custom-scrollbar">
                <div className="space-y-8">
                  <div className="relative">
                    <img src={image} alt={name} className="w-full h-[300px] object-cover rounded-3xl" />
                    <div className="absolute inset-x-0 bottom-0 py-4 px-6 bg-gradient-to-t from-[#0e1628] to-transparent">
                      <p className="text-[#f0e8d5] text-lg italic shadow-sm">"{story}"</p>
                    </div>
                  </div>
                  
                  <div className="bg-[#4a6aff]/5 p-6 rounded-3xl border border-[#4a6aff]/10">
                    <h4 className="flex items-center gap-2 text-[#4a6aff] font-bold mb-3 uppercase tracking-widest text-xs">
                      <History className="w-4 h-4" /> Purana Itihas
                    </h4>
                    <p className="text-slate-300 text-[15px] leading-relaxed">{details?.history}</p>
                  </div>

                  <div className="bg-white/5 p-5 rounded-2xl border border-white/5 flex gap-4 items-center">
                    <div className="bg-white/5 p-3 rounded-xl border border-white/10 shrink-0">
                      <Sparkles className="w-5 h-5 text-yellow-400" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-500 mb-1">Sahi Time</p>
                      <p className="text-white text-sm">{details?.bestTime}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

const MoodSelector = ({ activeMood, setActiveMood }) => {
  const moods = [
    { id: 'All', icon: '🌍' },
    { id: 'Romantic', icon: '❤️' },
    { id: 'Solo', icon: '🌿' },
    { id: 'Adventure', icon: '⚡' },
    { id: 'Spiritual', icon: '🛕' }
  ]

  return (
    <div className="flex flex-wrap justify-center gap-4 my-12">
      {moods.map(m => (
        <button
          key={m.id}
          onClick={() => setActiveMood(m.id)}
          className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all ${activeMood === m.id ? 'bg-indigo-500 text-white scale-105 shadow-xl shadow-indigo-500/30' : 'glass text-slate-400 hover:bg-white/10'}`}
        >
          <span>{m.icon}</span>
          {m.id}
        </button>
      ))}
    </div>
  )
}

export { LandmarkCard, MoodSelector }
