import React, { useState, useEffect, useRef } from 'react';
import MapGuide from './MapGuide';

// ============================================
// METRO ROUTE FINDER DATA & LOGIC
// ============================================

const metroLines = {
  Red: ['Dilshad Garden', 'Shahdara', 'Welcome', 'Seelampur', 'Kashmere Gate', 'Tis Hazari', 'Netaji Subhash Place', 'Rithala'],
  Yellow: ['Samaypur Badli', 'Vishwavidyalaya', 'Vidhan Sabha', 'Kashmere Gate', 'Chandni Chowk', 'Chawri Bazar', 'New Delhi', 'Rajiv Chowk', 'Patel Chowk', 'Central Secretariat', 'INA', 'Saket', 'Hauz Khas', 'Qutab Minar', 'Millennium City Centre'],
  Blue: ['Dwarka Sector 21', 'Dwarka', 'Janakpuri West', 'Rajouri Garden', 'Rajiv Chowk', 'Barakhamba Road', 'Mandi House', 'Supreme Court', 'Yamuna Bank', 'Akshardham', 'Mayur Vihar-I', 'Botanical Garden', 'Noida Electronic City'],
  Green: ['Inderlok', 'Ashok Park Main', 'Punjabi Bagh', 'Tikri Border'],
  Violet: ['Kashmere Gate', 'Jama Masjid', 'Delhi Gate', 'ITO', 'Mandi House', 'Janpath', 'Central Secretariat', 'Khan Market', 'JLN Stadium', 'Lajpat Nagar', 'Kalkaji Mandir', 'Nehru Place', 'Raja Nahar Singh'],
  Pink: ['Majlis Park', 'Netaji Subhash Place', 'Punjabi Bagh West', 'Rajouri Garden', 'Delhi Cantt.', 'Durgabai Deshmukh South Campus', 'Sarojini Nagar', 'INA', 'Lajpat Nagar', 'Mayur Vihar-I', 'Shiv Vihar'],
  Magenta: ['Janakpuri West', 'Hauz Khas', 'Kalkaji Mandir', 'Okhla Bird Sanctuary', 'Botanical Garden'],
  Grey: ['Dwarka', 'Najafgarh', 'Dhansa Bus Stand'],
  Aqua: ['Sector 51 Noida', 'Pari Chowk', 'Depot Station'],
  Orange: ['New Delhi', 'Shivaji Stadium', 'Dhaula Kuan', 'Delhi Aerocity', 'IGI Airport', 'Dwarka Sector 21']
};

const lineColors = {
  Red: '#e53935', Yellow: '#f9a825', Blue: '#1565c0', Green: '#2e7d32',
  Violet: '#6a1b9a', Pink: '#e91e8c', Magenta: '#c2185b', Grey: '#607d8b',
  Aqua: '#00bcd4', Orange: '#ff6f00'
};

const allStations = Array.from(new Set(Object.values(metroLines).flat())).sort();

const graph = {};
allStations.forEach(s => graph[s] = []);
Object.keys(metroLines).forEach(line => {
  const st = metroLines[line];
  for (let i = 0; i < st.length; i++) {
    if (i > 0) graph[st[i]].push({ node: st[i - 1], line });
    if (i < st.length - 1) graph[st[i]].push({ node: st[i + 1], line });
  }
});

function bfs(start, end) {
  if (start === end) return [];
  const queue = [{ node: start, path: [{ name: start, line: null }] }];
  const visited = new Set();
  visited.add(start);

  while (queue.length > 0) {
    const { node, path } = queue.shift();
    if (node === end) return path;

    for (const neighbor of graph[node]) {
      if (!visited.has(neighbor.node)) {
        visited.add(neighbor.node);
        queue.push({
          node: neighbor.node,
          path: [...path, { name: neighbor.node, line: neighbor.line }]
        });
      }
    }
  }
  return null;
}

const AutocompleteInput = ({ value, onChange, placeholder, options, borderColor }) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filtered = options.filter(opt => opt.toLowerCase().includes(value.toLowerCase()) && opt !== value);

  return (
    <div ref={containerRef} style={{ position: 'relative', width: '100%' }}>
      <input
        type="text"
        value={value}
        onChange={(e) => { onChange(e.target.value); setIsOpen(true); }}
        onFocus={() => setIsOpen(true)}
        placeholder={placeholder}
        style={{ ...styles.input, borderLeftColor: borderColor, borderLeftWidth: '4px' }}
      />
      {isOpen && filtered.length > 0 && (
        <ul style={styles.suggestionsList}>
          {filtered.map(opt => (
            <li
              key={opt}
              style={styles.suggestionItem}
              onClick={() => { onChange(opt); setIsOpen(false); }}
            >
              {opt}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

function MetroRouteFinder() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [route, setRoute] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  const executeSearch = (start, end) => {
    setHasSearched(true);
    if (!allStations.includes(start) || !allStations.includes(end)) {
      setRoute(null);
      return;
    }
    const path = bfs(start, end);
    if (!path) {
      setRoute(null);
      return;
    }

    const processedRoute = [];
    let currentLine = path.length > 1 ? path[1].line : null;
    let interchanges = 0;

    // Add start station
    processedRoute.push({
      type: 'board',
      station: path[0].name,
      line: currentLine,
      color: lineColors[currentLine]
    });

    for (let i = 1; i < path.length - 1; i++) {
      if (path[i + 1].line !== path[i].line) {
        interchanges++;
        processedRoute.push({
          type: 'interchange',
          station: path[i].name,
          fromLine: path[i].line,
          toLine: path[i + 1].line,
          fromColor: lineColors[path[i].line],
          toColor: lineColors[path[i + 1].line]
        });
        currentLine = path[i + 1].line;
      } else {
        processedRoute.push({
          type: 'station',
          station: path[i].name,
          line: path[i].line,
          color: lineColors[path[i].line]
        });
      }
    }

    // Add end station
    if (path.length > 1) {
      const last = path[path.length - 1];
      processedRoute.push({
        type: 'destination',
        station: last.name,
        line: last.line,
        color: lineColors[last.line]
      });
    }

    setRoute({
      path: processedRoute,
      totalStations: path.length - 1,
      timeMins: Math.ceil((path.length - 1) * 1.5),
      interchanges
    });
  };

  const handleSearch = () => executeSearch(from, to);

  const handleSwap = () => {
    const tempF = from;
    const tempT = to;
    setFrom(tempT);
    setTo(tempF);
    if (hasSearched && tempF && tempT) {
      executeSearch(tempT, tempF);
    }
  };

  const quickRoutes = [
    { from: 'Rajiv Chowk', to: 'Akshardham' },
    { from: 'New Delhi', to: 'Qutab Minar' },
    { from: 'Kashmere Gate', to: 'Hauz Khas' }
  ];

  return (
    <div style={styles.metroContainer}>
      
      <div style={styles.metroCard}>
        <div style={styles.inputSection}>
          <div style={styles.inputWrapper}>
            <label style={styles.inputLabel}>🚇 Kahan se?</label>
            <AutocompleteInput
              value={from}
              onChange={setFrom}
              placeholder="Station ka naam likho..."
              options={allStations}
              borderColor="#00c9a7"
            />
          </div>

          <button style={styles.swapButton} onClick={handleSwap} title="Swap Stations">
            ⇅
          </button>

          <div style={styles.inputWrapper}>
            <label style={styles.inputLabel}>📍 Kahan jaana hai?</label>
            <AutocompleteInput
              value={to}
              onChange={setTo}
              placeholder="Destination station..."
              options={allStations}
              borderColor="#ff9800"
            />
          </div>
        </div>
        
        <button style={styles.button} onClick={handleSearch}>
          Dhundo Route
        </button>
      </div>

      {!hasSearched ? (
        <div style={styles.emptyState}>
          <div style={styles.emptyIcon}>✨🚇</div>
          <h3 style={styles.emptyTitle}>Apna safar shuru karo!</h3>
          <p style={styles.emptyDesc}>Upar station bharo aur route dhundo.</p>
          
          <div style={styles.quickRoutesContainer}>
            {quickRoutes.map((r, i) => (
              <button 
                key={i} 
                style={styles.quickRouteChip}
                onClick={() => {
                  setFrom(r.from);
                  setTo(r.to);
                  executeSearch(r.from, r.to);
                }}
              >
                {r.from} → {r.to}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div style={styles.resultContainer}>
          {!route ? (
            <div style={styles.errorCard}>
              <span style={{ fontSize: '32px' }}>😕</span>
              <h3 style={{ margin: '10px 0', color: '#ff8a80', fontSize: '18px' }}>Yeh route nahi mila</h3>
              <p style={{ margin: 0, color: '#a0a0bd', fontSize: '14px' }}>Station ka naam check karo aur wapas try karo.</p>
            </div>
          ) : (
            <div style={styles.routeCard}>
              <div style={styles.routeSummary}>
                <strong>🚇 {route.totalStations} stations</strong>
                <span>·</span>
                <strong>⏱ ~{route.timeMins} mins</strong>
                <span>·</span>
                <strong>🔄 {route.interchanges} interchanges</strong>
              </div>

              <div style={styles.timeline}>
                {route.path.map((step, idx) => {
                  const isLast = idx === route.path.length - 1;
                  const lineStyle = isLast ? { borderLeftColor: 'transparent' } : { borderLeftColor: step.color || '#2a2a4a' };

                  if (step.type === 'board') {
                    return (
                      <div key={idx} style={{...styles.timelineStep, ...lineStyle}}>
                        <div style={{ ...styles.timelineDotBig, backgroundColor: step.color }} />
                        <div style={styles.timelineContent}>
                          <span style={styles.startBadge}>START</span>
                          <h4 style={styles.boardText}>{step.station}</h4>
                          <span style={{color: step.color, fontSize: '12px', fontWeight: 'bold'}}>{step.line} Line</span>
                        </div>
                      </div>
                    );
                  }
                  
                  if (step.type === 'interchange') {
                    return (
                      <div key={idx} style={{...styles.timelineStep, borderLeftColor: step.toColor}}>
                        <div style={styles.timelineInterchangeIcon}>◆</div>
                        <div style={styles.timelineContent}>
                          <h4 style={styles.interchangeText}>{step.station}</h4>
                          <div style={styles.interchangeBadgeHighlight}>
                            Change here → <span style={{color: step.toColor, marginLeft:'4px'}}>{step.toLine} Line</span>
                          </div>
                        </div>
                      </div>
                    );
                  }

                  if (step.type === 'station') {
                    return (
                      <div key={idx} style={{...styles.timelineStep, ...lineStyle}}>
                        <div style={{ ...styles.timelineDotSmall, backgroundColor: step.color }} />
                        <div style={styles.timelineContent}>
                          <span style={styles.stationText}>{step.station}</span>
                        </div>
                      </div>
                    );
                  }

                  if (step.type === 'destination') {
                    return (
                      <div key={idx} style={{...styles.timelineStep, ...lineStyle}}>
                        <div style={{ ...styles.timelineDotBig, backgroundColor: step.color }} />
                        <div style={styles.timelineContent}>
                          <span style={styles.endBadge}>END</span>
                          <h4 style={styles.destinationText}>{step.station}</h4>
                        </div>
                      </div>
                    );
                  }
                  return null;
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================
// MAIN SAFARNAMA COMPONENT
// ============================================

export default function Safarnama({ landmarks }) {
  const [activePanel, setActivePanel] = useState('map');

  return (
    <div style={styles.container}>
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-panel {
          animation: fade-in 0.4s ease-out forwards;
        }
      `}</style>

      <div style={styles.cardContainer}>
        <div 
          onClick={() => setActivePanel('map')}
          style={{
            ...styles.card,
            backgroundColor: activePanel === 'map' ? '#1a1a36' : '#12122a',
            borderColor: activePanel === 'map' ? '#00c9a7' : '#1f1f3a',
            boxShadow: activePanel === 'map' ? '0 0 20px rgba(0, 201, 167, 0.25)' : 'none'
          }}
        >
          <span style={{ fontSize: '26px', marginRight: '10px' }}>🗺️</span>
          <span style={{ ...styles.cardLabel, color: activePanel === 'map' ? '#00c9a7' : '#ffffff' }}>Naksha</span>
        </div>

        <div 
          onClick={() => setActivePanel('metro')}
          style={{
            ...styles.card,
            backgroundColor: activePanel === 'metro' ? '#1a1a36' : '#12122a',
            borderColor: activePanel === 'metro' ? '#00c9a7' : '#1f1f3a',
            boxShadow: activePanel === 'metro' ? '0 0 20px rgba(0, 201, 167, 0.25)' : 'none'
          }}
        >
          <span style={{ fontSize: '26px', marginRight: '10px' }}>🚇</span>
          <span style={{ ...styles.cardLabel, color: activePanel === 'metro' ? '#00c9a7' : '#ffffff' }}>Metro Guide</span>
        </div>
      </div>

      <div style={styles.panelContent}>
        {activePanel === 'map' && (
          <div className="fade-panel">
            <MapGuide destination={{ lat: 28.6562, lng: 77.2410, name: "Red Fort" }} />
          </div>
        )}
        {activePanel === 'metro' && (
          <div className="fade-panel">
            <MetroRouteFinder />
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  // Shared & Layout
  container: {
    backgroundColor: '#0d0d1a',
    minHeight: '100vh',
    padding: '40px 20px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'
  },
  cardContainer: {
    display: 'flex',
    flexDirection: 'row',
    gap: '20px',
    justifyContent: 'center',
    marginBottom: '50px',
    flexWrap: 'wrap'
  },
  card: {
    flex: '1 1 250px',
    maxWidth: '300px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px 20px',
    borderRadius: '16px',
    border: '2px solid',
    cursor: 'pointer',
    transition: 'all 0.3s ease-in-out'
  },
  cardLabel: {
    fontSize: '20px',
    fontWeight: '700',
    transition: 'color 0.3s ease-in-out'
  },
  panelContent: {
    maxWidth: '1200px',
    margin: '0 auto'
  },

  // Metro Route Finder Component
  metroContainer: {
    backgroundColor: '#0d0d1a',
    color: '#e2e2e8',
    padding: '0 20px',
    maxWidth: '600px',
    margin: '0 auto',
    borderRadius: '16px'
  },
  metroCard: {
    backgroundColor: '#12122a',
    padding: '28px',
    borderRadius: '16px',
    border: '1px solid #1f1f3a',
    marginBottom: '24px',
    boxShadow: '0 8px 30px rgba(0,0,0,0.5)'
  },
  inputSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginBottom: '24px',
    position: 'relative'
  },
  inputWrapper: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
  },
  inputLabel: {
    fontSize: '13px',
    fontWeight: '700',
    color: '#a0a0bd',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  },
  swapButton: {
    position: 'absolute',
    top: '50%',
    right: '20px',
    transform: 'translateY(-50%)',
    backgroundColor: '#2a2a4a',
    color: '#fff',
    border: 'none',
    borderRadius: '50%',
    width: '36px',
    height: '36px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '16px',
    cursor: 'pointer',
    zIndex: 2,
    boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
    transition: 'background 0.2s'
  },
  input: {
    width: '100%',
    padding: '16px',
    borderRadius: '12px',
    border: '1px solid #2a2a4a',
    backgroundColor: '#0d0d1a',
    color: '#fff',
    fontSize: '15px',
    outline: 'none',
    boxSizing: 'border-box'
  },
  suggestionsList: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    backgroundColor: '#1a1a36',
    border: '1px solid #2a2a4a',
    borderRadius: '8px',
    margin: '4px 0 0 0',
    padding: 0,
    listStyle: 'none',
    maxHeight: '200px',
    overflowY: 'auto',
    zIndex: 10,
    boxShadow: '0 10px 20px rgba(0,0,0,0.5)'
  },
  suggestionItem: {
    padding: '12px 16px',
    cursor: 'pointer',
    borderBottom: '1px solid #2a2a4a',
    color: '#d4d4e3',
    fontSize: '14px'
  },
  button: {
    width: '100%',
    padding: '16px',
    backgroundColor: '#00c9a7',
    color: '#000',
    border: 'none',
    borderRadius: '12px',
    fontSize: '16px',
    fontWeight: '800',
    letterSpacing: '0.5px',
    cursor: 'pointer',
    transition: 'opacity 0.2s'
  },
  emptyState: {
    backgroundColor: '#12122a',
    padding: '40px 20px',
    borderRadius: '16px',
    textAlign: 'center',
    border: '1px dashed #2a2a4a'
  },
  emptyIcon: {
    fontSize: '48px',
    marginBottom: '16px'
  },
  emptyTitle: {
    margin: '0 0 8px 0',
    fontSize: '20px',
    color: '#fff'
  },
  emptyDesc: {
    margin: '0 0 24px 0',
    color: '#a0a0bd',
    fontSize: '14px'
  },
  quickRoutesContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    alignItems: 'center'
  },
  quickRouteChip: {
    backgroundColor: '#1a1a36',
    border: '1px solid #2a2a4a',
    color: '#e2e2e8',
    padding: '10px 16px',
    borderRadius: '20px',
    fontSize: '13px',
    cursor: 'pointer',
    transition: 'all 0.2s',
    fontWeight: '600'
  },
  resultContainer: {
    marginTop: '20px'
  },
  errorCard: {
    backgroundColor: '#1a1a36',
    padding: '40px 20px',
    borderRadius: '16px',
    border: '1px solid #e53935',
    textAlign: 'center'
  },
  routeCard: {
    backgroundColor: '#12122a',
    padding: '24px 24px 40px 24px',
    borderRadius: '16px',
    border: '1px solid #1f1f3a'
  },
  routeSummary: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '30px',
    backgroundColor: '#1a1a36',
    padding: '12px',
    borderRadius: '12px',
    fontSize: '14px',
    color: '#d4d4e3',
    border: '1px solid #2a2a4a'
  },
  timeline: {
    display: 'flex',
    flexDirection: 'column'
  },
  timelineStep: {
    position: 'relative',
    paddingLeft: '32px',
    paddingBottom: '24px',
    borderLeftWidth: '3px',
    borderLeftStyle: 'solid'
  },
  timelineDotBig: {
    position: 'absolute',
    left: '-10px',
    top: '0',
    width: '16px',
    height: '16px',
    borderRadius: '50%',
    border: '3px solid #1a1a36'
  },
  timelineDotSmall: {
    position: 'absolute',
    left: '-6px',
    top: '4px',
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    border: '2px solid #12122a'
  },
  timelineInterchangeIcon: {
    position: 'absolute',
    left: '-12px',
    top: '0',
    width: '22px',
    height: '22px',
    borderRadius: '4px',
    transform: 'rotate(45deg)',
    backgroundColor: '#fff',
    color: '#000',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '14px',
    fontWeight: 'bold',
    border: '2px solid #000'
  },
  timelineContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    marginTop: '-4px'
  },
  startBadge: {
    fontSize: '10px',
    fontWeight: '800',
    color: '#00c9a7',
    letterSpacing: '1px'
  },
  endBadge: {
    fontSize: '10px',
    fontWeight: '800',
    color: '#ff9800',
    letterSpacing: '1px'
  },
  boardText: {
    margin: 0,
    fontSize: '18px',
    color: '#ffffff',
    fontWeight: '700'
  },
  interchangeText: {
    margin: 0,
    fontSize: '18px',
    color: '#ffffff',
    fontWeight: '700'
  },
  stationText: {
    fontSize: '15px',
    color: '#a0a0bd',
    fontWeight: '500'
  },
  destinationText: {
    margin: 0,
    fontSize: '20px',
    color: '#ff9800',
    fontWeight: '800'
  },
  interchangeBadgeHighlight: {
    display: 'inline-block',
    padding: '6px 12px',
    borderRadius: '8px',
    backgroundColor: 'rgba(255, 235, 59, 0.1)',
    color: '#ffeb3b',
    fontSize: '13px',
    fontWeight: '700',
    border: '1px solid rgba(255, 235, 59, 0.3)',
    marginTop: '4px',
    maxWidth: 'fit-content'
  }
};
