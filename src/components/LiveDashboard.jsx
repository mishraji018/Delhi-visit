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
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
      <div className="glass p-4 rounded-2xl flex items-center gap-4">
        <Cloud className="text-indigo-400 w-8 h-8" />
        <div>
          <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">MAUSAM</p>
          <p className="text-sm font-bold">{data.weather}</p>
        </div>
      </div>
      <div className="glass p-4 rounded-2xl flex items-center gap-4">
        <TrainFront className="text-emerald-400 w-8 h-8" />
        <div>
          <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">METRO STATUS</p>
          <p className="text-sm font-bold text-emerald-400">{data.metro}</p>
        </div>
      </div>
      <div className="glass p-4 rounded-2xl flex items-center gap-4">
        <Users className="text-amber-400 w-8 h-8" />
        <div>
          <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">BHEED KITNI HAI</p>
          <p className="text-sm font-bold">{data.crowd}</p>
        </div>
      </div>
      <div className="glass p-4 rounded-2xl flex items-center gap-4">
        <Clock className="text-indigo-400 w-8 h-8" />
        <div>
          <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">ABHI KA WAQT</p>
          <p className="text-sm font-bold">{data.time}</p>
        </div>
      </div>
    </div>
  )
}

export default LiveDashboard
