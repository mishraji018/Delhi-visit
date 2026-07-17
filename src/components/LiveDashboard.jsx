import React, { useState, useEffect } from 'react'
import { Cloud, TrainFront, Users, Clock } from 'lucide-react'

const LiveDashboard = () => {
  const [data, setData] = useState({
    weather: '32°C Sunny',
    metro: 'On-Time',
    crowd: 'High (CP)',
    time: new Date().toLocaleTimeString()
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setData(prev => ({
        ...prev,
        time: new Date().toLocaleTimeString()
      }))
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto px-4 w-full">
      <div className="glass glass-hover p-5 flex flex-col justify-center items-start gap-3 cursor-default group">
        <div className="bg-blue-500/10 p-3 rounded-xl group-hover:bg-blue-500/20 transition-colors">
          <Cloud className="text-primary w-6 h-6" />
        </div>
        <div>
          <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider mb-1">Mausam</p>
          <p className="text-base font-bold text-slate-100">{data.weather}</p>
        </div>
      </div>
      
      <div className="glass glass-hover p-5 flex flex-col justify-center items-start gap-3 cursor-default group">
        <div className="bg-emerald-500/10 p-3 rounded-xl group-hover:bg-emerald-500/20 transition-colors">
          <TrainFront className="text-accent w-6 h-6" />
        </div>
        <div>
          <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider mb-1">Metro Status</p>
          <p className="text-base font-bold text-accent drop-shadow-[0_0_8px_rgba(16,185,129,0.3)]">{data.metro}</p>
        </div>
      </div>
      
      <div className="glass glass-hover p-5 flex flex-col justify-center items-start gap-3 cursor-default group">
        <div className="bg-amber-500/10 p-3 rounded-xl group-hover:bg-amber-500/20 transition-colors">
          <Users className="text-amber-400 w-6 h-6" />
        </div>
        <div>
          <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider mb-1">Bheed Kitni Hai</p>
          <p className="text-base font-bold text-slate-100">{data.crowd}</p>
        </div>
      </div>
      
      <div className="glass glass-hover p-5 flex flex-col justify-center items-start gap-3 cursor-default group">
        <div className="bg-indigo-500/10 p-3 rounded-xl group-hover:bg-indigo-500/20 transition-colors">
          <Clock className="text-indigo-400 w-6 h-6" />
        </div>
        <div>
          <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider mb-1">Abhi Ka Waqt</p>
          <p className="text-base font-bold text-slate-100 tabular-nums">{data.time}</p>
        </div>
      </div>
    </div>
  )
}

export default LiveDashboard
