import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import { motion, AnimatePresence } from 'framer-motion';
import 'mapbox-gl/dist/mapbox-gl.css';
import { MapPin, Navigation, Search, Info, Sparkles } from 'lucide-react';

// ⚠️ PASTE YOUR MAPBOX ACCESS TOKEN HERE
// Get it free at: https://www.mapbox.com/
const MAPBOX_TOKEN = "PASTE_YOUR_MAPBOX_TOKEN_HERE";

const MiniMap = ({ landmarks = [] }) => {
  const mapContainer = useRef(null);
  const map = useRef(null);
  
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [fromSuggestions, setFromSuggestions] = useState([]);
  const [toSuggestions, setToSuggestions] = useState([]);
  const [selectedFrom, setSelectedFrom] = useState(null);
  const [selectedTo, setSelectedTo] = useState(null);
  const [routeInfo, setRouteInfo] = useState(null);
  const [activeSuggestion, setActiveSuggestion] = useState(null); // 'from' or 'to'
  const [cursor, setCursor] = useState(-1);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (map.current || !mapContainer.current) return;
    mapboxgl.accessToken = MAPBOX_TOKEN || '';
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/dark-v11',
      center: [77.2090, 28.6139],
      zoom: 11,
      pitch: 45,
    });

    landmarks.forEach((landmark) => {
      if (landmark.lat && landmark.lng) {
        const el = document.createElement('div');
        el.className = 'custom-marker';
        el.style.width = '12px';
        el.style.height = '12px';
        el.style.backgroundColor = '#6366f1';
        el.style.borderRadius = '50%';
        el.style.border = '2px solid white';
        el.style.boxShadow = '0 0 10px rgba(99, 102, 241, 0.8)';
        el.style.cursor = 'pointer';

        new mapboxgl.Marker(el)
          .setLngLat([landmark.lng, landmark.lat])
          .setPopup(
            new mapboxgl.Popup({ offset: 25 })
              .setHTML(`<div style="color: #1e293b; padding: 5px;">
                          <h4 style="margin: 0; font-weight: 900;">${landmark.name}</h4>
                          <p style="margin: 0; font-size: 10px;">${landmark.category}</p>
                        </div>`)
          )
          .addTo(map.current);
      }
    });

    return () => map.current?.remove();
  }, [landmarks]);

  const getMetadata = (name, category = '') => {
    const areaMap = {
      'Red Fort': 'Old Delhi',
      'Chandni Chowk': 'Old Delhi',
      'Jama Masjid': 'Old Delhi',
      'Paranthewali Gali': 'Old Delhi',
      'India Gate': 'Central Delhi',
      'The Imperial': 'Central Delhi',
      'Bloomrooms': 'Central Delhi',
      'Qutub Minar': 'South Delhi',
      'Haus Khas': 'South Delhi',
      'Lodhi Garden': 'South Delhi',
      'Lotus Temple': 'South-East Delhi',
      'Akshardham': 'East Delhi',
      'Majnu ka Tilla': 'North Delhi',
      'Sunder Nursery': 'South-East Delhi',
      'Garden of Five Senses': 'South Delhi',
      'Saket': 'South Delhi'
    };

    const iconMap = {
      'Safar': '🏛️',
      'Zayka': '🍜',
      'Sukun': '🌳',
      'Stay': '🏨',
      'Spiritual': '🛕',
      'Station': '🚇'
    };

    let area = 'Delhi Area';
    for (const key in areaMap) {
      if (name.includes(key)) area = areaMap[key];
    }

    let icon = '📍';
    if (category.includes('Safar')) icon = '🏛️';
    else if (category.includes('Zayka')) icon = '🍜';
    else if (category.includes('Sukun')) icon = '🌳';
    else if (category.includes('Stay')) icon = '🏨';
    else if (name.toLowerCase().includes('metro')) icon = '🚇';

    return { area, icon };
  };

  const Highlight = ({ text, query }) => {
    if (!query) return <span>{text}</span>;
    const parts = text.split(new RegExp(`(${query})`, 'gi'));
    return (
      <span>
        {parts.map((part, i) => 
          part.toLowerCase() === query.toLowerCase() ? (
            <span key={i} className="text-indigo-400 font-black">{part}</span>
          ) : (
            part
          )
        )}
      </span>
    );
  };

  const fetchSuggestions = async (query, setSuggestions) => {
    if (MAPBOX_TOKEN === 'PASTE_YOUR_MAPBOX_TOKEN_HERE') {
      console.warn("Mapbox Token missing. Map features are limited.");
      const localMatches = landmarks
        .filter(l => l.name.toLowerCase().includes(query.toLowerCase()))
        .map(l => ({
          id: `local-${l.name}`,
          place_name: l.name,
          center: [l.lng, l.lat],
          type: 'local',
          category: l.category,
          image: l.image
        }));
      setSuggestions(localMatches.length > 0 ? localMatches : landmarks.slice(0, 5).map(l => ({
        id: `popular-${l.name}`,
        place_name: l.name,
        center: [l.lng, l.lat],
        type: 'local',
        category: l.category,
        image: l.image
      })));
      return;
    }

    if (query.trim() === '') {
      // Show Popular Picks (Elite) when empty
      const popular = landmarks.slice(0, 5).map(l => ({
        id: `popular-${l.name}`,
        place_name: l.name,
        center: [l.lng, l.lat],
        type: 'local',
        category: l.category,
        image: l.image
      }));
      setSuggestions(popular);
      return;
    }

    setIsLoading(true);
    const localMatches = landmarks
      .filter(l => l.name.toLowerCase().includes(query.toLowerCase()))
      .map(l => ({
        id: `local-${l.name}`,
        place_name: l.name,
        center: [l.lng, l.lat],
        type: 'local',
        category: l.category,
        image: l.image
      }));

    try {
      const response = await fetch(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(query + ' Delhi')}.json?access_token=${MAPBOX_TOKEN}&bbox=76.84,28.41,77.35,28.88&limit=5`
      );
      const data = await response.json();
      const apiMatches = data.features || [];
      const filteredApi = apiMatches.filter(api => 
        !localMatches.some(loc => loc.place_name.toLowerCase().includes(api.text.toLowerCase()))
      ).map(api => ({
        ...api,
        place_name: api.text,
        type: 'mapbox',
        category: api.properties?.category || 'Location'
      }));

      setSuggestions([...localMatches, ...filteredApi]);
    } catch (err) {
      setSuggestions(localMatches);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e, list, onSelect) => {
    if (e.key === 'ArrowDown') {
      setCursor(prev => (prev < list.length - 1 ? prev + 1 : prev));
    } else if (e.key === 'ArrowUp') {
      setCursor(prev => (prev > 0 ? prev - 1 : prev));
    } else if (e.key === 'Enter' && cursor >= 0) {
      onSelect(list[cursor]);
    }
  };

  const getRoute = async () => {
    if (!selectedFrom || !selectedTo) {
      alert("Bhai, suggestions mein se jagah select karo!");
      return;
    }

    if (MAPBOX_TOKEN === 'PASTE_YOUR_MAPBOX_TOKEN_HERE') {
      console.warn("Mapbox Token missing. Simulating route for local testing.");
      // Just set some dummy info so the user sees something
      setRouteInfo({ distance: "12.5", duration: "25" });
      alert("Token missing! Asli route ke liye apna Mapbox token generate karke 'MiniMap.jsx' mein paste karein.");
      return;
    }

    const start = selectedFrom.center;
    const end = selectedTo.center;
    const query = await fetch(
      `https://api.mapbox.com/directions/v5/mapbox/driving/${start[0]},${start[1]};${end[0]},${end[1]}?steps=true&geometries=geojson&access_token=${MAPBOX_TOKEN}`,
      { method: 'GET' }
    );
    const json = await query.json();
    if (!json.routes || json.routes.length === 0) return;
    const data = json.routes[0];
    const route = data.geometry.coordinates;
    const geojson = {
      type: 'Feature',
      properties: {},
      geometry: { type: 'LineString', coordinates: route }
    };
    if (map.current.getSource('route')) {
      map.current.getSource('route').setData(geojson);
    } else {
      map.current.addLayer({
        id: 'route',
        type: 'line',
        source: { type: 'geojson', data: geojson },
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: {
          'line-color': '#6366f1',
          'line-width': 5,
          'line-opacity': 1,
          'line-gradient': ['interpolate', ['linear'], ['line-progress'], 0, '#6366f1', 1, '#a855f7']
        }
      });
    }
    setRouteInfo({ distance: (data.distance / 1000).toFixed(2), duration: Math.floor(data.duration / 60) });
    const bounds = new mapboxgl.LngLatBounds(route[0], route[0]);
    for (const coord of route) { bounds.extend(coord); }
    map.current.fitBounds(bounds, { padding: 80 });
  };

  return (
    <div className="w-full relative group">
      <div className="absolute inset-0 bg-indigo-500/10 blur-[100px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
      
      <div className="glass overflow-hidden rounded-[40px] border-white/10 shadow-2xl relative z-10">
        <div className="grid lg:grid-cols-3">
          {/* Map Section */}
          <div className="lg:col-span-2 h-[500px] relative">
            <div ref={mapContainer} className="w-full h-full" />
            <div className="absolute top-6 left-6 flex items-center gap-3 bg-slate-900/80 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
               <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
               <p className="text-[10px] font-black uppercase tracking-widest text-white">Live Explorer View</p>
            </div>
          </div>

          {/* Controls Section */}
          <div className="p-8 bg-slate-900/40 backdrop-blur-2xl flex flex-col justify-between border-l border-white/10 relative">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="bg-indigo-500/20 p-2 rounded-xl">
                  <Navigation className="text-indigo-400 w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-black uppercase tracking-tight">Mini Explorer</h3>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-none mt-1 italic">Crafting your legend...</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="relative group/input">
                  <Search className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${activeSuggestion === 'from' ? 'text-indigo-400' : 'text-slate-500'}`} />
                  <input 
                    type="text"
                    placeholder="Kahan se? (e.g. Red Fort)"
                    value={from}
                    onFocus={() => {
                      setActiveSuggestion('from');
                      setCursor(-1);
                      if (from === '') fetchSuggestions('', setFromSuggestions);
                    }}
                    onBlur={() => setTimeout(() => { if(activeSuggestion === 'from') setActiveSuggestion(null); }, 200)}
                    onKeyDown={(e) => handleKeyDown(e, fromSuggestions, (item) => {
                      setFrom(item.place_name);
                      setSelectedFrom(item);
                      setFromSuggestions([]);
                      setActiveSuggestion(null);
                    })}
                    onChange={(e) => {
                      setFrom(e.target.value);
                      fetchSuggestions(e.target.value, setFromSuggestions);
                    }}
                    className="w-full glass bg-white/5 border-white/10 pl-12 pr-4 py-4 rounded-2xl text-[11px] font-bold focus:border-indigo-500 outline-none transition-all placeholder:text-slate-600 focus:bg-white/10"
                  />
                  
                  <AnimatePresence>
                    {activeSuggestion === 'from' && fromSuggestions.length > 0 && (
                      <motion.div 
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        className="absolute top-full left-0 w-full mt-2 glass border border-white/10 rounded-2xl overflow-hidden z-[100] shadow-2xl"
                      >
                        {fromSuggestions.map((item, idx) => {
                          const meta = getMetadata(item.place_name, item.category);
                          return (
                            <button
                              key={item.id}
                              onMouseEnter={() => setCursor(idx)}
                              onClick={() => {
                                setFrom(item.place_name);
                                setSelectedFrom(item);
                                setFromSuggestions([]);
                                setActiveSuggestion(null);
                              }}
                              className={`w-full px-4 py-3 text-left transition-all flex items-center gap-4 border-b border-white/5 last:border-0 ${cursor === idx ? 'bg-white/10' : 'hover:bg-white/5'}`}
                            >
                              <div className="relative w-10 h-10 rounded-xl overflow-hidden flex-shrink-0 bg-slate-800 flex items-center justify-center text-xl">
                                {item.image ? (
                                  <img src={item.image} alt="" className="w-full h-full object-cover" />
                                ) : (
                                  <span>{meta.icon}</span>
                                )}
                              </div>
                              <div className="flex-1 overflow-hidden">
                                <p className="text-[11px] font-black text-white leading-tight truncate">
                                  <Highlight text={item.place_name} query={from} />
                                </p>
                                <p className="text-[9px] text-slate-500 mt-1 uppercase font-bold tracking-tight">
                                  {meta.icon} {item.category || 'Delhi Spot'} • <span className="text-indigo-400/60">{meta.area}</span>
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="relative group/input">
                  <MapPin className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${activeSuggestion === 'to' ? 'text-emerald-400' : 'text-slate-500'}`} />
                  <input 
                    type="text"
                    placeholder="Kahan tak? (e.g. India Gate)"
                    value={to}
                    onFocus={() => {
                      setActiveSuggestion('to');
                      setCursor(-1);
                      if (to === '') fetchSuggestions('', setToSuggestions);
                    }}
                    onBlur={() => setTimeout(() => { if(activeSuggestion === 'to') setActiveSuggestion(null); }, 200)}
                    onKeyDown={(e) => handleKeyDown(e, toSuggestions, (item) => {
                      setTo(item.place_name);
                      setSelectedTo(item);
                      setToSuggestions([]);
                      setActiveSuggestion(null);
                    })}
                    onChange={(e) => {
                      setTo(e.target.value);
                      fetchSuggestions(e.target.value, setToSuggestions);
                    }}
                    className="w-full glass bg-white/5 border-white/10 pl-12 pr-4 py-4 rounded-2xl text-[11px] font-bold focus:border-indigo-500 outline-none transition-all placeholder:text-slate-600 focus:bg-white/10"
                  />
                  <AnimatePresence>
                    {activeSuggestion === 'to' && toSuggestions.length > 0 && (
                      <motion.div 
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        className="absolute top-full left-0 w-full mt-2 glass border border-white/10 rounded-2xl overflow-hidden z-[100] shadow-2xl"
                      >
                        {toSuggestions.map((item, idx) => {
                          const meta = getMetadata(item.place_name, item.category);
                          return (
                            <button
                              key={item.id}
                              onMouseEnter={() => setCursor(idx)}
                              onClick={() => {
                                setTo(item.place_name);
                                setSelectedTo(item);
                                setToSuggestions([]);
                                setActiveSuggestion(null);
                              }}
                              className={`w-full px-4 py-3 text-left transition-all flex items-center gap-4 border-b border-white/5 last:border-0 ${cursor === idx ? 'bg-white/10' : 'hover:bg-white/5'}`}
                            >
                              <div className="relative w-10 h-10 rounded-xl overflow-hidden flex-shrink-0 bg-slate-800 flex items-center justify-center text-xl">
                                {item.image ? (
                                  <img src={item.image} alt="" className="w-full h-full object-cover" />
                                ) : (
                                  <span>{meta.icon}</span>
                                )}
                              </div>
                              <div className="flex-1 overflow-hidden">
                                <p className="text-[11px] font-black text-white leading-tight truncate">
                                  <Highlight text={item.place_name} query={to} />
                                </p>
                                <p className="text-[9px] text-slate-500 mt-1 uppercase font-bold tracking-tight">
                                  {meta.icon} {item.category || 'Delhi Spot'} • <span className="text-indigo-400/60">{meta.area}</span>
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <button 
                  onClick={getRoute}
                  className="w-full btn-water !py-5 text-[11px] uppercase font-black tracking-[0.2em] shadow-xl shadow-indigo-500/20 active:scale-95 transition-transform"
                >
                  Safar Shuru Karein
                </button>
              </div>

              {routeInfo && (
                <div className="p-6 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-[32px] border border-indigo-500/20 animate-in fade-in zoom-in-95 group/metrics">
                  <div className="flex justify-between items-center mb-4">
                    <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Safar Metrics</p>
                    <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="group-hover/metrics:translate-x-1 transition-transform">
                      <p className="text-[9px] text-slate-500 uppercase font-black tracking-tighter mb-1">Total Distance</p>
                      <p className="text-2xl font-black text-white">{routeInfo.distance}<span className="text-xs ml-1 text-slate-500">KM</span></p>
                    </div>
                    <div className="group-hover/metrics:-translate-x-1 transition-transform">
                      <p className="text-[9px] text-slate-500 uppercase font-black tracking-tighter mb-1">Travel Time</p>
                      <p className="text-2xl font-black text-white">{routeInfo.duration}<span className="text-xs ml-1 text-slate-500">MIN</span></p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="pt-8">
              <p className="text-[9px] text-slate-600 font-bold leading-relaxed italic uppercase tracking-tighter">
                *Local traffic aur Metro timings ke hisab se duration badal sakta hai.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MiniMap;
