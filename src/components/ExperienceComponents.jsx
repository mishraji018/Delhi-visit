import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Navigation, X, TrainFront, Search, History, Sparkles, Map } from 'lucide-react'

const LandmarkCard = ({ name, story, metro, icon: Icon, mood, image, details }) => {
  const [showDetails, setShowDetails] = React.useState(false)
  const [activeTab, setActiveTab] = React.useState('Story') // 'Story' or 'Route'
  const [selectedHub, setSelectedHub] = React.useState('NDLS')

  return (
    <>
      <motion.div 
        whileHover={{ y: -10 }}
        onClick={() => { setShowDetails(true); setActiveTab('Story'); }}
        className="glass p-6 rounded-3xl group cursor-pointer border-transparent hover:border-indigo-500/50 transition-all duration-500"
      >
        <div className="relative mb-6 overflow-hidden rounded-2xl h-48 bg-slate-800 flex items-center justify-center">
           <img 
             src={image} 
             alt={name} 
             className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-110 transition-all duration-700" 
           />
           <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />
           <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-indigo-300 border border-white/10">
             {mood}
           </div>
        </div>
        
        <h3 className="text-xl font-bold mb-3 flex items-center gap-2 group-hover:text-indigo-400 transition-colors">
          {name}
        </h3>
        
        <p className="text-slate-400 text-sm leading-relaxed mb-6 italic opacity-80 group-hover:opacity-100 transition-opacity line-clamp-2">
          "{story}"
        </p>

        <div className="flex gap-2">
          <button className="bg-indigo-500/10 flex-1 py-3 rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-indigo-500 hover:text-white transition-all border border-indigo-500/20">
             Kahani
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); setShowDetails(true); setActiveTab('Route'); }}
            className="bg-white/5 flex-1 py-3 rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-white/10 transition-all border border-white/10"
          >
             Rasta
          </button>
        </div>
      </motion.div>

      {/* Detail Modal */}
      <AnimatePresence>
        {showDetails && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-dark/80 backdrop-blur-sm"
            onClick={() => setShowDetails(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="glass max-w-2xl w-full max-h-[90vh] overflow-hidden rounded-[40px] flex flex-col relative border-indigo-500/30 shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              {/* Header */}
              <div className="p-8 pb-4 flex justify-between items-start">
                <div className="flex items-center gap-4">
                   <div className="bg-indigo-500 p-2 rounded-xl">
                      <Icon className="text-white w-6 h-6" />
                   </div>
                   <div>
                      <h2 className="text-3xl font-black leading-tight">{name}</h2>
                      <div className="flex items-center gap-2 text-indigo-300 text-xs mt-1">
                        <MapPin className="w-3 h-3" />
                        <span>Near {metro}</span>
                      </div>
                   </div>
                </div>
                <button 
                  onClick={() => setShowDetails(false)}
                  className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Tabs */}
              <div className="px-8 flex gap-4 border-b border-white/5">
                {[
                  { id: 'Story', label: 'Landmark ki Kahani' },
                  { id: 'Route', label: 'Yahan Kaise Pahunchein?' }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`pb-4 text-xs font-black uppercase tracking-widest transition-all relative ${
                      activeTab === tab.id ? 'text-indigo-400' : 'text-slate-500 hover:text-white'
                    }`}
                  >
                    {tab.label}
                    {activeTab === tab.id && (
                      <motion.div layoutId="tabLine" className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-500 rounded-t-full" />
                    )}
                  </button>
                ))}
              </div>

              {/* Scrollable Content */}
              <div className="p-8 overflow-y-auto flex-1 custom-scrollbar">
                {activeTab === 'Story' ? (
                  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <img src={image} alt={name} className="w-full h-64 object-cover rounded-3xl shadow-xl" />
                    <p className="text-lg text-slate-300 italic">"{story}"</p>
                    
                    <div className="space-y-6">
                      <div className="glass p-6 rounded-[28px] border-white/5 bg-indigo-500/5">
                        <h4 className="flex items-center gap-2 text-white font-bold mb-4 uppercase tracking-widest text-[10px]">
                          <History className="w-3 h-3 text-indigo-400" /> Purana Itihas
                        </h4>
                        <p className="text-slate-300 text-sm leading-relaxed">{details?.history}</p>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                          <p className="text-[10px] uppercase font-bold text-slate-500 mb-1">Sahi Time</p>
                          <p className="text-white text-sm">{details?.bestTime}</p>
                        </div>
                        <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                          <p className="text-[10px] uppercase font-bold text-slate-500 mb-1">Pro Tip</p>
                          <p className="text-white text-sm">{details?.tip}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    {/* Mini Map Search Mockup */}
                    <div className="glass p-8 rounded-[32px] border-indigo-500/20 bg-gradient-to-br from-indigo-900/30 via-slate-900/60 to-purple-900/20 shadow-inner">
                      <div className="flex items-center justify-between mb-8">
                        <h4 className="text-[10px] font-black uppercase tracking-[0.3em] bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                          Safarnama Route Finder
                        </h4>
                        <div className="flex gap-2 p-1 bg-white/5 rounded-full border border-white/10">
                           {['NDLS', 'DLI', 'HNZM'].map(hub => (
                             <button
                               key={hub}
                               onClick={() => setSelectedHub(hub)}
                               className={`px-4 py-1.5 rounded-full text-[9px] font-black transition-all duration-300 ${
                                 selectedHub === hub 
                                   ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30' 
                                   : 'text-slate-400 hover:text-white'
                               }`}
                             >
                               {hub}
                             </button>
                           ))}
                        </div>
                      </div>

                      {/* Dynamic Route Visualization with Gradient Path */}
                      <div className="relative pl-10 space-y-10">
                        {/* Gradient Path Line */}
                        <div className="absolute left-[15px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-indigo-500 via-purple-500 to-emerald-500 opacity-30 shadow-[0_0_15px_rgba(99,102,241,0.3)]" />

                        {/* Start Point */}
                        <div className="relative">
                          <div className="absolute -left-[43px] top-0 bg-gradient-to-br from-indigo-500 to-blue-600 w-5 h-5 rounded-full border-4 border-slate-900 shadow-[0_0_15px_rgba(99,102,241,0.5)] z-10" />
                          <h5 className="text-xs font-black text-white mb-1 group">
                             {selectedHub === 'NDLS' && "New Delhi Railway Station (NDLS)"}
                             {selectedHub === 'DLI' && "Old Delhi Railway Station (DLI)"}
                             {selectedHub === 'HNZM' && "Hazrat Nizamuddin (HNZM)"}
                          </h5>
                          <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Apka shuruaati point</p>
                        </div>

                        {/* Middle Connection */}
                        <div className="relative">
                          <div className="absolute -left-[43px] top-0 bg-gradient-to-br from-slate-700 to-slate-900 w-5 h-5 rounded-full border-4 border-slate-900 z-10" />
                          <h5 className="text-xs font-bold text-slate-200 mb-1 flex items-center gap-2">
                             <div className="bg-indigo-500/20 p-1.5 rounded-lg">
                               <TrainFront className="w-3.5 h-3.5 text-indigo-400" /> 
                             </div>
                             {selectedHub === 'NDLS' ? "Metro / Local Connect" : "Direct Connectivity"}
                          </h5>
                          <div className="p-3 bg-white/5 rounded-2xl border border-white/5 mt-2">
                            <p className="text-[11px] text-indigo-200 leading-relaxed">
                               {selectedHub === 'NDLS' && (details?.metroRoute?.line.includes('Violet') 
                                 ? "Ajmere Gate side se Yellow Line lo, Kashmere Gate par Violet badlo." 
                                 : `Yellow Line pakdo seedha ${details?.metroRoute?.station || 'destination'} tak.`)}
                               {selectedHub === 'DLI' && (name === "Red Fort" ? "Seedha pedal chale jao, 10 min ka rasta hai." : "Metro (Yellow Line) station ke andar hi hai.")}
                               {selectedHub === 'HNZM' && (details?.railwayRoute?.station === "Hazrat Nizamuddin (HNZM)" 
                                 ? "Station se bahar aate hi auto milega, 5-10 min ki doori hai." 
                                 : "Prepaid auto ya Uber kar lo, sabse best rahega.")}
                            </p>
                          </div>
                        </div>

                        {/* Destination Station */}
                        <div className="relative">
                          <div className="absolute -left-[43px] top-0 bg-gradient-to-br from-purple-500 to-indigo-600 w-5 h-5 rounded-full border-4 border-slate-900 animate-pulse shadow-[0_0_20px_rgba(168,85,247,0.4)] z-10" />
                          <h5 className="text-xs font-black text-white mb-1 uppercase tracking-tight">{details?.metroRoute?.station || metro}</h5>
                          <div className="flex items-center gap-2 mt-1">
                             <div className="h-[1px] w-4 bg-indigo-500/30" />
                             <p className="text-[10px] text-indigo-300 font-bold uppercase tracking-widest">
                               Exit via <span className="text-white px-2 py-0.5 bg-indigo-500/40 rounded-md">{details?.metroRoute?.exit || 'Main Gate'}</span>
                             </p>
                          </div>
                        </div>

                        {/* Last Mile */}
                        <div className="relative">
                          <div className="absolute -left-[43px] top-0 bg-gradient-to-br from-emerald-400 to-teal-600 w-5 h-5 rounded-full border-4 border-slate-900 shadow-[0_0_15px_rgba(16,185,129,0.4)] z-10" />
                          <div className="bg-emerald-500/10 p-4 rounded-2xl border border-emerald-500/20">
                            <h5 className="text-[10px] font-black text-emerald-400 mb-2 uppercase tracking-[0.2em]">Safar Puri hui!</h5>
                            <p className="text-[11px] text-slate-300 italic leading-relaxed">"{details?.metroRoute?.detail || "Saamne hi destination hai."}"</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-4 pt-4">
                      <a 
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name + ' Delhi')}`}
                        target="_blank"
                        className="btn-water flex-[1.5] justify-center py-4 text-[11px] font-black uppercase tracking-[0.2em] bg-gradient-to-r from-indigo-600 to-indigo-800 shadow-xl shadow-indigo-900/20"
                      >
                        <Navigation className="w-4 h-4 mr-2" />
                        Live Rasta Dekho
                      </a>
                      <button 
                        onClick={() => setActiveTab('Story')}
                        className="glass flex-1 justify-center py-4 text-[11px] font-black uppercase tracking-[0.2em] border-white/10 hover:bg-white/10 transition-all hover:scale-105"
                      >
                        Kahani
                      </button>
                    </div>
                  </div>
                )}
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
