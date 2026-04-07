import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Navigation, Clock, MapPin, Map as MapIcon, ArrowRight, Search, LocateFixed, X } from 'lucide-react';

const createPulsingDot = () => L.divIcon({
  className: 'pulsing-dot-wrapper',
  html: `<div class="pulsing-dot"></div>`,
  iconSize: [20, 20],
  iconAnchor: [10, 10]
});

const destIcon = L.divIcon({
  className: 'custom-dest-marker',
  html: `<div style="width:32px;height:32px;background:#4f46e5;border-radius:50%;border:2px solid white;display:flex;align-items:center;justify-content:center;">
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>
  </div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32]
});

const fromIcon = L.divIcon({
  className: 'custom-from-marker',
  html: `<div style="width:32px;height:32px;background:#3b82f6;border-radius:50%;border:2px solid white;display:flex;align-items:center;justify-content:center;">
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg>
  </div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});

const DEFAULT_CENTER = [28.6139, 77.2090];

const MapBoundsRefresher = ({ fromLoc, toLoc, routeGeom }) => {
  const map = useMap();
  useEffect(() => {
    if (fromLoc && toLoc) {
      const bounds = L.latLngBounds([
        [fromLoc.lat, fromLoc.lng],
        [toLoc.lat, toLoc.lng]
      ]);
      if (routeGeom?.length > 0) {
        routeGeom.forEach(c => bounds.extend([c[0], c[1]]));
      }
      map.fitBounds(bounds, { padding: [50, 50], animate: true });
    } else if (toLoc) {
      map.flyTo([toLoc.lat, toLoc.lng], 14);
    } else if (fromLoc) {
      map.flyTo([fromLoc.lat, fromLoc.lng], 14);
    }
  }, [fromLoc, toLoc, map, routeGeom]);
  return null;
};

// Nominatim search (free, no API key)
const searchPlaces = async (query) => {
  if (!query || query.length < 2) return [];
  const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query + ' Delhi India')}&format=json&limit=5&addressdetails=1`;
  const res = await fetch(url, { headers: { 'Accept-Language': 'en' } });
  const data = await res.json();
  return data.map(p => ({
    name: p.display_name.split(',').slice(0, 2).join(', '),
    lat: parseFloat(p.lat),
    lng: parseFloat(p.lon)
  }));
};

const SearchInput = ({ label, value, onChange, icon: Icon, iconColor, accentColor, onUseCurrentLocation }) => {
  const [query, setQuery] = useState(value?.name || '');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const timerRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    setQuery(value?.name || '');
  }, [value]);

  useEffect(() => {
    const handleClick = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    setOpen(true);
    clearTimeout(timerRef.current);
    if (val.length < 2) { setResults([]); return; }
    timerRef.current = setTimeout(async () => {
      setLoading(true);
      const res = await searchPlaces(val);
      setResults(res);
      setLoading(false);
    }, 400);
  };

  const handleSelect = (place) => {
    setQuery(place.name);
    setResults([]);
    setOpen(false);
    onChange(place);
  };

  const handleClear = () => {
    setQuery('');
    setResults([]);
    onChange(null);
  };

  return (
    <div ref={wrapperRef} style={{ position: 'relative', flex: 1 }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        background: 'rgba(255,255,255,0.06)', borderRadius: 16,
        border: `1px solid rgba(255,255,255,0.1)`, padding: '10px 14px'
      }}>
        <div style={{
          background: `${iconColor}22`, borderRadius: '50%',
          width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
        }}>
          <Icon size={16} color={iconColor} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ fontSize: 10, color: '#94a3b8', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', margin: 0 }}>{label}</p>
          <input
            value={query}
            onChange={handleChange}
            onFocus={() => setOpen(true)}
            placeholder={`Search location...`}
            style={{
              background: 'none', border: 'none', outline: 'none',
              color: 'white', fontSize: 13, fontWeight: 700, width: '100%', padding: 0, marginTop: 2
            }}
          />
        </div>
        {query ? (
          <button onClick={handleClear} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
            <X size={14} color="#94a3b8" />
          </button>
        ) : onUseCurrentLocation ? (
          <button onClick={onUseCurrentLocation} title="Use my location" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
            <LocateFixed size={16} color={iconColor} />
          </button>
        ) : null}
      </div>

      {open && (results.length > 0 || loading) && (
        <div style={{
          position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 9999,
          background: '#1e1b4b', border: '1px solid rgba(255,255,255,0.15)',
          borderRadius: 12, marginTop: 4, overflow: 'hidden', boxShadow: '0 8px 32px rgba(0,0,0,0.4)'
        }}>
          {loading && (
            <div style={{ padding: '10px 14px', fontSize: 12, color: '#94a3b8' }}>Searching...</div>
          )}
          {results.map((r, i) => (
            <div key={i} onClick={() => handleSelect(r)} style={{
              padding: '10px 14px', cursor: 'pointer', fontSize: 12, color: 'white',
              borderBottom: i < results.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
              display: 'flex', alignItems: 'center', gap: 8,
              transition: 'background 0.15s'
            }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <Search size={12} color="#64748b" style={{ flexShrink: 0 }} />
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const MapGuide = ({ destination: defaultDest }) => {
  const [fromLoc, setFromLoc] = useState(null);
  const [toLoc, setToLoc] = useState(defaultDest || null);
  const [routeInfo, setRouteInfo] = useState(null);
  const [routeCoords, setRouteCoords] = useState([]);
  const [gettingLocation, setGettingLocation] = useState(false);

  const mapCenter = fromLoc
    ? [fromLoc.lat, fromLoc.lng]
    : toLoc
      ? [toLoc.lat, toLoc.lng]
      : DEFAULT_CENTER;

  const handleUseCurrentLocation = () => {
    setGettingLocation(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setFromLoc({ lat: pos.coords.latitude, lng: pos.coords.longitude, name: 'Your Location' });
        setGettingLocation(false);
      },
      () => {
        setFromLoc({ lat: DEFAULT_CENTER[0], lng: DEFAULT_CENTER[1], name: 'New Delhi (Default)' });
        setGettingLocation(false);
      },
      { enableHighAccuracy: true, timeout: 6000 }
    );
  };

  useEffect(() => {
    if (!fromLoc || !toLoc) { setRouteCoords([]); setRouteInfo(null); return; }
    const fetchRoute = async () => {
      try {
        const url = `https://router.project-osrm.org/route/v1/driving/${fromLoc.lng},${fromLoc.lat};${toLoc.lng},${toLoc.lat}?overview=full&geometries=geojson`;
        const res = await fetch(url);
        const data = await res.json();
        if (data.code === 'Ok' && data.routes.length > 0) {
          const route = data.routes[0];
          setRouteCoords(route.geometry.coordinates.map(c => [c[1], c[0]]));
          setRouteInfo({
            distance: (route.distance / 1000).toFixed(1),
            time: Math.round(route.duration / 60)
          });
        } else throw new Error();
      } catch {
        setRouteCoords([[fromLoc.lat, fromLoc.lng], [toLoc.lat, toLoc.lng]]);
        setRouteInfo(null);
      }
    };
    fetchRoute();
  }, [fromLoc, toLoc]);

  const handleGetDirections = () => {
    if (fromLoc && toLoc) {
      window.open(`https://www.google.com/maps/dir/?api=1&origin=${fromLoc.lat},${fromLoc.lng}&destination=${toLoc.lat},${toLoc.lng}`, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', width: '100%', maxWidth: 900,
      margin: '2rem auto', borderRadius: 24, overflow: 'visible',
      boxShadow: '0 20px 60px rgba(0,0,0,0.3)', border: '1px solid rgba(99,102,241,0.2)',
      background: 'rgba(15,12,41,0.85)', backdropFilter: 'blur(20px)'
    }}>
      <style>{`
        .pulsing-dot {
          width: 14px; height: 14px; background: #3b82f6;
          border-radius: 50%; border: 2px solid white;
          animation: pulse2 2s infinite;
        }
        @keyframes pulse2 {
          0% { box-shadow: 0 0 0 0 rgba(59,130,246,0.7); }
          70% { box-shadow: 0 0 0 10px rgba(59,130,246,0); }
          100% { box-shadow: 0 0 0 0 rgba(59,130,246,0); }
        }
        .leaflet-container { font-family: inherit; }
      `}</style>

      {/* Search Bar */}
      <div style={{ padding: '20px 20px 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <SearchInput
            label="From"
            value={fromLoc}
            onChange={setFromLoc}
            icon={Navigation}
            iconColor="#3b82f6"
            accentColor="#3b82f6"
            onUseCurrentLocation={handleUseCurrentLocation}
          />
          <SearchInput
            label="To"
            value={toLoc}
            onChange={setToLoc}
            icon={MapPin}
            iconColor="#6366f1"
            accentColor="#6366f1"
          />
        </div>
        {gettingLocation && (
          <p style={{ fontSize: 11, color: '#60a5fa', margin: '4px 0 0', paddingLeft: 4 }}>
            Getting your location...
          </p>
        )}
      </div>

      {/* Map */}
      <div style={{ position: 'relative', height: 380, margin: '16px 0 0', overflow: 'hidden' }}>
        <MapContainer center={mapCenter} zoom={12} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          />
          {fromLoc && (
            <Marker position={[fromLoc.lat, fromLoc.lng]} icon={fromLoc.name === 'Your Location' ? createPulsingDot() : fromIcon}>
              <Popup><b>From:</b> {fromLoc.name}</Popup>
            </Marker>
          )}
          {toLoc && (
            <Marker position={[toLoc.lat, toLoc.lng]} icon={destIcon}>
              <Popup><b>To:</b> {toLoc.name}</Popup>
            </Marker>
          )}
          {routeCoords.length > 0 && (
            <Polyline positions={routeCoords} color="#4f46e5" weight={4} opacity={0.85} />
          )}
          <MapBoundsRefresher fromLoc={fromLoc} toLoc={toLoc} routeGeom={routeCoords} />
        </MapContainer>
      </div>

      {/* Info + Button */}
      <div style={{
        padding: '16px 20px 20px',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
          {routeInfo ? (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <MapIcon size={16} color="#34d399" />
                <span style={{ fontSize: 14, fontWeight: 700, color: '#d1fae5' }}>{routeInfo.distance} km</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Clock size={16} color="#fbbf24" />
                <span style={{ fontSize: 14, fontWeight: 700, color: '#fef3c7' }}>{routeInfo.time} mins</span>
              </div>
            </>
          ) : (
            <span style={{ fontSize: 12, color: '#64748b' }}>
              {fromLoc && toLoc ? 'Calculating route...' : 'Select From & To to get directions'}
            </span>
          )}
        </div>

        <button
          onClick={handleGetDirections}
          disabled={!fromLoc || !toLoc}
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            background: fromLoc && toLoc ? '#4f46e5' : '#334155',
            color: 'white', border: 'none', borderRadius: 14,
            padding: '12px 24px', fontWeight: 700, fontSize: 14,
            cursor: fromLoc && toLoc ? 'pointer' : 'not-allowed',
            transition: 'all 0.2s', opacity: fromLoc && toLoc ? 1 : 0.5
          }}
          onMouseEnter={e => { if (fromLoc && toLoc) e.currentTarget.style.background = '#4338ca'; }}
          onMouseLeave={e => { if (fromLoc && toLoc) e.currentTarget.style.background = '#4f46e5'; }}
        >
          Get Directions <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default MapGuide;