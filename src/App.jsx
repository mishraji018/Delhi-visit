import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Gem, 
  MapPin, 
  Compass, 
  Sparkles, 
  Plane, 
  History, 
  Palmtree, 
  Heart,
  Activity,
  Flame,
  Info,
  Utensils,
  Trees,
  Hotel
} from 'lucide-react'
import Hero3D from './components/Hero3D'
import LiveDashboard from './components/LiveDashboard'
import AIPlanner from './components/AIPlanner'
import AIAssistant from './components/AIAssistant'
import { LandmarkCard, MoodSelector } from './components/ExperienceComponents'
import MiniMap from './components/MiniMap'

// Initial Experience Categories
const categories = [
  { id: 'Safar', icon: Compass, label: 'Safar' },
  { id: 'Zayka', icon: Utensils, label: 'Zayka' },
  { id: 'Sukun', icon: Trees, label: 'Sukun' },
  { id: 'Stay', icon: Hotel, label: 'Stay' }
]

const landmarks = [
  // SAFAR (Heritage)
  { 
    name: "Red Fort", 
    category: "Safar",
    story: "Wahi lal patthar ki deewarein jahan Mughal Badshaho ka raaj tha. Mughal Empire ki shaan ko mehsoos karo.", 
    metro: "Chandni Chowk", 
    icon: History, 
    mood: 'History',
    image: '/landmarks/red_fort.png',
    lat: 28.6562,
    lng: 77.2410,
    details: {
      history: "Shah Jahan ne 1639 mein banwaya tha. Yeh 200 saal tak Mughal Badshaho ka ghar raha. Iski deewarein India ki azadi ka saboot hain.",
      bestTime: "Subah (9:30 AM) crowd se bachne ke liye.",
      tip: "Sham ko yahan ka Sound and Light show bilkul miss mat karna.",
      metroRoute: {
         station: "Lal Qila (Violet Line)",
         line: "Violet",
         exit: "Gate 4",
         detail: "Saamne hi Kila dikhega core. Chandni Chowk (Yellow) se e-rickshaw le lo."
      },
      railwayRoute: {
         station: "Old Delhi Railway Station (DLI)",
         time: "10 min walk",
         mode: "Walk/Rickshaw"
      }
    }
  },
  { 
    name: "India Gate", 
    category: "Safar",
    story: "Sunset ka nazara yahan sabse best hai. Desh ke veero ki yaad mein bani ek shandaar jagah.", 
    metro: "Central Secretariat", 
    icon: Flame, 
    mood: 'Romantic',
    image: '/landmarks/india_gate.png',
    lat: 28.6129,
    lng: 77.2295,
    details: {
      history: "First World War mein shaheed hue 70,000 jawano ki yaad mein banaya gaya. Amar Jawan Jyoti hamesha chalti rehti hai.",
      bestTime: "Sunset (6:00 PM - 8:00 PM) lighting ke liye.",
      tip: "Nearby Kartavya Path par Chaat zaroor try karein.",
      metroRoute: {
         station: "Central Secretariat (Yellow/Violet)",
         line: "Yellow/Violet",
         exit: "Gate 3",
         detail: "Kartavya Path ke side-side walk karte hue 10-min mein pahunch jaoge."
      },
      railwayRoute: {
         station: "NDLS",
         time: "15 min",
         mode: "Auto/E-Rickshaw (Rs 50-70)"
      }
    }
  },
  { 
    name: "Qutub Minar", 
    category: "Safar",
    story: "Duniya ki sabse unchi brick minar. Indo-Islamic architecture ka ek lajawab namuna.", 
    metro: "Qutub Minar", 
    icon: History, 
    mood: 'History',
    image: 'https://images.unsplash.com/photo-1544013584-635293756f70?auto=format&fit=crop&w=1200&q=80',
    lat: 28.5244,
    lng: 77.1855,
    details: {
      history: "1192 mein Qutb-ud-din Aibak ne iska kaam shuru karwaya tha. Yeh UNESCO World Heritage site hai.",
      bestTime: "Dopahar (3:00 PM - 5:00 PM) dhoop mein minar chamakti hai.",
      tip: "Iron Pillar ko miss mat karna—ispe saalo se zang nahi laga hai.",
      metroRoute: {
         station: "Qutub Minar (Yellow Line)",
         line: "Yellow",
         exit: "Gate 1",
         detail: "Wahan se bus (534) ya auto le lo (Rs 10 sharing, Rs 50 private)."
      },
      railwayRoute: {
         station: "NDLS",
         time: "40 min",
         mode: "Metro (Yellow Line) direct"
      }
    }
  },
  { 
    name: "Humayun's Tomb", 
    category: "Safar",
    story: "Taj Mahal ki inspiration. Mughal architecture ki khubsurti ka ek shandaar misal.", 
    metro: "JLN Stadium", 
    icon: History, 
    mood: 'History',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bbaa?auto=format&fit=crop&w=1200&q=80',
    lat: 28.5933,
    lng: 77.2507,
    details: {
      history: "1570 mein bana yeh tomb Humayun ki yaad mein unki pehli patni ne banwaya tha. Yeh India ka pehla garden-tomb hai.",
      bestTime: "Sunrise ke waqt, jab pani mein tomb ka reflection dikhta hai.",
      tip: "Paas hi Sundar Nursery hai, wahan bhi zaroor jayein.",
      metroRoute: {
         station: "JLN Stadium (Violet Line)",
         line: "Violet",
         exit: "Gate 2",
         detail: "Wahan se 1.5km pedal ya auto le lo (Rs 40)."
      },
      railwayRoute: {
         station: "Hazrat Nizamuddin (HNZM)",
         time: "5 min",
         mode: "Auto/E-Rickshaw"
      }
    }
  },
  { 
    name: "Lotus Temple", 
    category: "Safar",
    story: "Shanti ka doosra naam. Iske marble petals aapko is bhag-daur bhari zindagi mein sukoon denge.", 
    metro: "Kalkaji Mandir", 
    icon: Palmtree, 
    mood: 'Spiritual',
    image: '/landmarks/lotus_temple.png',
    lat: 28.5535,
    lng: 77.2588,
    details: {
      history: "1986 mein bana yeh temple kisi bhi dharam ke liye khula hai. Iska design khile hue kamal jaisa hai.",
      bestTime: "Jaldi subah (8:00 AM) ya band hone se pehle (5:00 PM).",
      tip: "Andar bilkul shanti banaye rakhein, asli sukoon wahin milega.",
      metroRoute: {
         station: "Kalkaji Mandir (Violet/Magenta)",
         line: "Violet/Magenta",
         exit: "Gate 2",
         detail: "Mandir ki entrance Metro se paas hi hai. 5-min walk."
      },
      railwayRoute: {
         station: "New Delhi (NDLS)",
         time: "35 min",
         mode: "Metro (Yellow then Violet at Kashmere Gate)"
      }
    }
  },
  { 
    name: "Akshardham Temple", 
    category: "Safar",
    story: "Modern spiritual architecture ka ajooba. 10,000 saal purani Indian culture ka ek shandaar namuna.", 
    metro: "Akshardham", 
    icon: Sparkles, 
    mood: 'Spiritual',
    image: '/landmarks/akshardham.png',
    lat: 28.6127,
    lng: 77.2773,
    details: {
      history: "2005 mein khula yeh temple Vastu Shastra ke hisab se bana hai. Yahan duniya ka sabse bada step-well (Yagnapurush Kund) hai.",
      bestTime: "Sham ko Musical Fountain show dekhne ke liye.",
      tip: "Temple ke andar phone aur camera bilkul allowed nahi hain.",
      metroRoute: {
         station: "Akshardham (Blue Line)",
         line: "Blue",
         exit: "Gate 1",
         detail: "Metro se utarte hi temple ki facade dikhayegi. Directly connected."
      },
      railwayRoute: {
         station: "Anand Vihar (ANVT)",
         time: "15 min",
         mode: "Metro (Blue Line)"
      }
    }
  },
  { 
    name: "Jama Masjid", 
    category: "Safar",
    story: "India ki sabse badi mosques mein se ek. Old Delhi ki shaan aur red sandstone ka ek bada ajooba.", 
    metro: "Jama Masjid", 
    icon: MapPin, 
    mood: 'Spiritual',
    image: '/landmarks/jama_masjid.png',
    lat: 28.6507,
    lng: 77.2339,
    details: {
      history: "Shah Jahan ne 1644 mein iska kaam shuru karwaya tha. 5,000 se zyada workers ne din raat ek karke isey banaya.",
      bestTime: "Subah jaldi ya non-prayer hours mein photos ke liye.",
      tip: "South minaret par chadh kar Old Delhi aur Red Fort ka aerial view dekhein.",
      metroRoute: {
         station: "Jama Masjid (Violet Line)",
         line: "Violet",
         exit: "Gate 3",
         detail: "Galiyon se nikalte hi Jama Masjid ka shandaar gate dikhega."
      },
      railwayRoute: {
         station: "New Delhi (NDLS)",
         time: "15 min",
         mode: "Metro (Yellow to Chawri Bazar, then Rikshaw)"
      }
    }
  },
  { 
    name: "Haus Khas Village", 
    category: "Safar",
    story: "Ek aisi jagah jahan 14th-century ki ruins aur aaj ki cool nightlife milte hain.", 
    metro: "Haus Khas", 
    icon: Activity, 
    mood: 'Adventure',
    image: '/landmarks/haus_khas.png',
    lat: 28.5528,
    lng: 77.1945,
    details: {
      history: "Alauddin Khalji ne yahan 13th century mein ek bada tank banwaya tha. Aaj yeh heritage aur modern vibes ka mix hai.",
      bestTime: "Sham ko Fort ghumne ke liye, aur phir raat ko dinner.",
      tip: "Fort ki ruins se sunset ka view South Delhi mein sabse best hai.",
      metroRoute: {
         station: "Hauz Khas (Yellow/Magenta)",
         line: "Yellow/Magenta",
         exit: "Gate 3",
         detail: "Auto le lo seedha HKV ke liye (Rs 40-50 sharing)."
      },
      railwayRoute: {
         station: "NDLS",
         time: "30 min",
         mode: "Metro (Yellow Line direct)"
      }
    }
  },
  { 
    name: "Lodhi Garden", 
    category: "Safar",
    story: "Itihas ke panno mein ghumne ka moka. Purani tombs aur lush greenery ke beech ek peaceful walk.", 
    metro: "Jor Bagh", 
    icon: Heart, 
    mood: 'Solo',
    image: '/landmarks/lodhi_garden.png',
    lat: 28.5931,
    lng: 77.2217,
    details: {
      history: "Yahan 15th aur 16th century ki Sayyid aur Lodi dynasties ki tombs hain. 1968 mein isey naya look diya gaya tha.",
      bestTime: "Subah sunrise (6:00 AM) walk ya yoga ke liye.",
      tip: "Bada Gumbad aur Sheesh Gumbad ka architecture zaroor dekhein.",
      metroRoute: {
         station: "Jor Bagh (Yellow Line)",
         line: "Yellow",
         exit: "Gate 2",
         detail: "Ek lambi aur khubsurat walk hai seedha garden ke gate tak."
      },
      railwayRoute: {
         station: "New Delhi (NDLS)",
         time: "20 min",
         mode: "Metro (Yellow Line direct)"
      }
    }
  },
  {
    name: "Chandni Chowk",
    category: "Safar",
    story: "Dilli ka saccha swad. Masalo ki khushbu, sona, aur wo purani galliyon ka jaadu.",
    metro: "Chandni Chowk (Yellow)",
    icon: MapPin,
    mood: 'Foodie',
    image: '/landmarks/chandni_chowk.png',
    lat: 28.6506,
    lng: 77.2309,
    details: {
      history: "Shah Jahan ki beti Jahanara ne isey 17th century mein design kiya tha. Kabhi yahan chand ki roshni canals mein dikhti thi.",
      bestTime: "Dopahar 11:00 AM se sham 5:00 PM shopping ke liye.",
      tip: "Rickshaw ride zaroor karein—wahi asli way hai galliyan ghumne ka.",
      metroRoute: {
         station: "Chandni Chowk (Yellow Line)",
         line: "Yellow",
         exit: "Gate 1",
         detail: "Saamne hi Old Delhi ki busy life shuru hai."
      },
      railwayRoute: {
         station: "Old Delhi (DLI)",
         time: "Direct",
         mode: "Metro Station inside Station Compound"
      }
    }
  },
  // ZAYKA (Food)
  {
    name: "Paranthewali Gali",
    category: "Zayka",
    story: "Dilli ka makhni swad! Yahan ke tale hue paranthe duniya bhar mein famous hain.",
    metro: "Chandni Chowk",
    icon: Utensils,
    mood: 'Foodie',
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1200&q=80',
    lat: 28.6558,
    lng: 77.2315,
    details: {
      history: "Yeh gali 1870 mein bani thi aur yahan 20 se zyada variety ke paranthe milte hain. Har celebrity yahan ka swad chak chuka hai.",
      bestTime: "Dopahar 12:00 PM (Fresh batch ke liye).",
      tip: "Mili-jhuli parantha try karen—ek mein hi double maza!",
      metroRoute: {
         station: "Chandni Chowk (Yellow Line)",
         line: "Yellow",
         exit: "Gate 1",
         detail: "Walk towards Katra Neel and then ask for Paranthewali Gali."
      },
      railwayRoute: {
         station: "NDLS",
         time: "15 min",
         mode: "Yellow Line Metro (3 stations)"
      }
    }
  },
  {
    name: "Majnu ka Tilla",
    category: "Zayka",
    story: "Dilli mein Tibet ki vibes. Laphing, Momos aur Butter Coffee ka asli maza yahi milega.",
    metro: "Vidhan Sabha",
    icon: Utensils,
    mood: 'Spiritual',
    image: 'https://images.unsplash.com/photo-1541600108535-4ae03673c79a?auto=format&fit=crop&w=1200&q=80',
    lat: 28.7032,
    lng: 77.2268,
    details: {
      history: "Sikh Guru Guru Nanak Dev ji ke naam par bani yeh colony ab Tibetans ka main hub hai. Narrow galliyan aur colorful cafes iski pehchan hain.",
      bestTime: "Sham 4:00 PM - 7:00 PM (Cafe hopping ke liye).",
      tip: "Yellow Laphing dry wali try karna, thoda teekha par zabardast!",
      metroRoute: {
         station: "Vidhan Sabha (Yellow Line)",
         line: "Yellow",
         exit: "Gate 2",
         detail: "Badi road se rikshaw le lo direct MKT ke liye (Rs 20-30)."
      },
      railwayRoute: {
         station: "New Delhi (NDLS)",
         time: "25 min",
         mode: "Metro (Yellow Line direct)"
      }
    }
  },
  // SUKUN (Parks)
  {
    name: "Sunder Nursery",
    category: "Sukun",
    story: "Dilli ka sabse sundar garden park. Heritage monuments aur lush greenery ke beech ek shandaar walk.",
    metro: "JLN Stadium",
    icon: Trees,
    mood: 'Solo',
    image: 'https://images.unsplash.com/photo-1585123334904-123456789012?auto=format&fit=crop&w=1200&q=80',
    lat: 28.5956,
    lng: 77.2312,
    details: {
      history: "The Agha Khan Trust ne is 16th century ke garden ko restore kiya hai. Yahan 15 se zyada heritage structures hain.",
      bestTime: "Sunset (5:00 PM) picnic ke liye.",
      tip: "Market days (weekends) par yahan organic food stalls lagte hain.",
      metroRoute: {
         station: "JLN Stadium (Violet Line)",
         line: "Violet",
         exit: "Gate 2",
         detail: "Walk towards Humayun's tomb entrance. Nursery paas hi hai."
      },
      railwayRoute: {
         station: "Hazrat Nizamuddin (HNZM)",
         time: "5 min",
         mode: "Auto/Rickshaw"
      }
    }
  },
  {
    name: "Garden of Five Senses",
    category: "Sukun",
    story: "Nature ke saath ek peaceful sham. Apne senses ko refresh karne ke liye sabse acchi jagah.",
    metro: "Saket",
    icon: Trees,
    mood: 'Romantic',
    image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1200&q=80',
    lat: 28.5141,
    lng: 77.1932,
    details: {
      history: "20 एकड़ mein phaila yeh garden dilli ke logo ko sukoon dene ke liye banaya gaya tha. Yahan kayi musical fountains bhi hain.",
      bestTime: "Sham (6:00 PM) lighting aur thandak ke liye.",
      tip: "Solar park area mein walk zaroor karein.",
      metroRoute: {
         station: "Saket (Yellow Line)",
         line: "Yellow",
         exit: "Gate 1",
         detail: "Garden ke liye auto le lo (Rs 15-20 sharing)."
      },
      railwayRoute: {
         station: "NDLS",
         time: "40 min",
         mode: "Metro (Yellow Line direct)"
      }
    }
  },
  // STAY (Hotels)
  {
    name: "The Imperial",
    category: "Stay",
    story: "Vintage shaan-o-shaukat. Ek bar yahan ka stay aapko British Era ki yaad dila dega.",
    metro: "Janpath",
    icon: Hotel,
    mood: 'Luxury',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    lat: 28.6252,
    lng: 77.2205,
    details: {
      history: "1931 mein bana yeh hotel Dilli ke sabse iconic aur purane luxury hotels mein se ek hai. Iska architecture Art Deco style mein hai.",
      bestTime: "Winer months (Nov-Feb) garden tea ke liye.",
      tip: "Hotel ki museum gallery ko miss mat karna—bohot purana collection hai.",
      metroRoute: {
         station: "Janpath (Violet Line)",
         line: "Violet",
         exit: "Gate 1",
         detail: "Exit karke bus 1 min ki walk hai hotel gate tak."
      },
      railwayRoute: {
         station: "New Delhi (NDLS)",
         time: "10 min",
         mode: "Auto (Janpath road)"
      }
    }
  },
  {
    name: "Bloomrooms @ Janpath",
    category: "Stay",
    story: "Modern, bright yellow aur budget-friendly. Stay ke liye ek cool aur fresh choice.",
    metro: "Janpath",
    icon: Hotel,
    mood: 'Modern',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
    lat: 28.6248,
    lng: 77.2210,
    details: {
      history: "Janpath ke heart mein bana yeh hotel apne signature yellow theme ke liye famous hai. Compact aur stylish rooms yahan ki khasiyat hain.",
      bestTime: "Weekend staycation ke liye.",
      tip: "Lobby area mein click hone wali photos Instagram ke liye perfect hain!",
      metroRoute: {
         station: "Janpath (Violet Line)",
         line: "Violet",
         exit: "Gate 2",
         detail: "Janpath Market se hote hue 5 min walk."
      },
      railwayRoute: {
         station: "New Delhi (NDLS)",
         time: "15 min",
         mode: "Auto or Metro via Kashmere Gate"
      }
    }
  }
]

function App() {
  const [activeCategory, setActiveCategory] = useState('Safar');
  const [activeSection, setActiveSection] = useState(null); // 'experience', 'planner', 'vibe'
  const [isChatOpen, setIsChatOpen] = useState(false);

  const filteredLandmarks = landmarks.filter(l => l.category === activeCategory);

  const toggleSection = (section) => {
    if (section === 'vibe') {
      setIsChatOpen(!isChatOpen);
      return;
    }
    setActiveSection(activeSection === section ? null : section);
  };

  return (
    <div className="min-h-screen bg-dark text-white font-['Outfit'] selection:bg-indigo-500/30">
      <AIAssistant landmarks={landmarks} isOpen={isChatOpen} setIsOpen={setIsChatOpen} />
      
      {/* Premium Navbar - Simplified */}
      <nav className="fixed top-0 w-full z-50 glass py-4 px-6 md:px-12 flex justify-between items-center rounded-b-3xl">
        <div className="flex items-center gap-2 text-2xl font-black tracking-tighter">
          <Gem className="text-indigo-400 w-8 h-8" />
          <span className="bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">DELHI ELITE</span>
        </div>
        <button className="btn-water transition-all hover:scale-105 active:scale-95">
           App Download
        </button>
      </nav>

      {/* Hero Section with Cinematic Image */}
      <section className="pt-32 pb-12 px-6 container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }} 
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="order-2 lg:order-1"
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-indigo-500/20 blur-[120px] rounded-full animate-pulse" />
              <div className="relative glass p-4 rounded-[40px] overflow-hidden border-white/20 shadow-2xl transform rotate-2 group-hover:rotate-0 transition-all duration-700">
                <img 
                  src="/landmarks/india_gate.png" 
                  alt="India Gate Cinematic" 
                  className="w-full h-[500px] object-cover rounded-[32px] brightness-110 group-hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent" />
                <div className="absolute bottom-10 left-10">
                   <div className="flex items-center gap-2 bg-indigo-500 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider mb-2">
                      <Flame className="w-3 h-3" /> Live Nazara
                   </div>
                   <h3 className="text-2xl font-black">India Gate</h3>
                   <p className="text-slate-300 text-sm italic">"Dilli ki shaan, hamesha roshan."</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }} 
            animate={{ opacity: 1, x: 0 }}
            className="order-1 lg:order-2"
          >
            <div className="inline-block bg-indigo-500/10 border border-indigo-500/20 px-4 py-1 rounded-full mb-6">
               <p className="text-xs font-black uppercase tracking-[0.2em] text-indigo-400 flex items-center gap-2">
                 <Sparkles className="w-3 h-3" /> The Experience Guide
               </p>
            </div>
            <h1 className="text-5xl md:text-7xl font-black leading-[0.9] mb-8">
               Delhi sirf ek <br/>
               <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-white to-slate-500">destination</span> nahi, <br/>
               Yeh ek <span className="italic text-indigo-400">feeling</span> hai.
            </h1>
            <p className="text-lg text-slate-400 leading-relaxed max-w-lg mb-8">
               Purani lists bhool jao. AI planning aur 3D exploration se Delhi ki kahaniyo mein kho jao.
            </p>
            <LiveDashboard />
          </motion.div>
        </div>
      </section>

      {/* Discovery Bar [NEW] - The Intergalactic Trigger */}
      <section className="container mx-auto px-6 mb-12">
        <div className="glass p-2 md:p-3 rounded-[32px] md:rounded-full border-white/10 shadow-2xl flex flex-col md:flex-row items-center justify-around gap-2 max-w-5xl mx-auto">
          {[
            { id: 'experience', label: 'EXPERIENCE LO', icon: Compass, color: 'bg-indigo-500' },
            { id: 'planner', label: 'SAFARNAMA', icon: MapPin, color: 'bg-emerald-500' },
            { id: 'vibe', label: 'APNI VIBE', icon: Sparkles, color: 'bg-purple-500' }
          ].map((bar) => (
            <button
              key={bar.id}
              onClick={() => toggleSection(bar.id)}
              className={`w-full md:w-auto flex items-center justify-center gap-3 px-8 py-5 rounded-[24px] md:rounded-full text-xs font-black uppercase tracking-[0.2em] transition-all duration-500 group relative overflow-hidden ${
                activeSection === bar.id || (bar.id === 'vibe' && isChatOpen)
                ? 'text-white' 
                : 'text-slate-400 hover:text-white'
              }`}
            >
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 ${bar.color}`} />
              {activeSection === bar.id && (
                <motion.div 
                  layoutId="activeTab" 
                  className={`absolute inset-0 ${bar.color} z-0 shadow-xl shadow-indigo-500/20`}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <bar.icon className={`w-4 h-4 z-10 transition-transform group-hover:rotate-12 ${activeSection === bar.id ? 'text-white' : 'text-slate-500 group-hover:text-white'}`} />
              <span className="z-10">{bar.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Main Content Reveal Area */}
      <AnimatePresence mode="wait">
        {activeSection === 'experience' && (
          <motion.section 
            key="experience"
            initial={{ opacity: 0, y: 50, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.6, ease: "circOut" }}
            id="experience" 
            className="py-12 px-6 container mx-auto scroll-mt-32"
          >
            <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-16">
              <div>
                <div className="inline-block bg-indigo-500/10 border border-indigo-500/20 px-4 py-1 rounded-full mb-4">
                   <p className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400">Dilli ka Safarnama</p>
                </div>
                <h2 className="text-4xl md:text-5xl font-black">
                  {activeCategory === 'Safar' && "Aitihasik Virasat"}
                  {activeCategory === 'Zayka' && "Dilli ka Swad"}
                  {activeCategory === 'Sukun' && "Shanti aur Sukun"}
                  {activeCategory === 'Stay' && "Elite Stays"}
                </h2>
              </div>

              {/* Tab Bar */}
              <div className="flex bg-white/5 p-2 rounded-[28px] border border-white/5 backdrop-blur-xl">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all duration-500 ${
                      activeCategory === cat.id 
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' 
                        : 'text-slate-500 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <cat.icon className="w-4 h-4" />
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <motion.div 
              layout
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {filteredLandmarks.map((landmark, index) => (
                  <motion.div
                    key={landmark.name}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <LandmarkCard {...landmark} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </motion.section>
        )}

        {activeSection === 'planner' && (
          <motion.section 
            key="planner"
            initial={{ opacity: 0, y: 50, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.6, ease: "circOut" }}
            id="planner" 
            className="py-12 relative scroll-mt-32"
          >
             <div className="container mx-auto px-6">
                 <div className="grid lg:grid-cols-2 gap-12 items-start">
                    <AIPlanner />
                    <div className="space-y-8">
                       <MiniMap landmarks={landmarks} />
                       <div className="glass p-6 rounded-[32px] border-emerald-500/20 bg-emerald-500/5">
                          <div className="flex items-center gap-3 mb-4">
                            <Sparkles className="w-5 h-5 text-emerald-400" />
                            <h4 className="text-sm font-black uppercase tracking-tight text-emerald-400">Pro-Explorer Tip</h4>
                          </div>
                          <p className="text-xs text-emerald-100/60 leading-relaxed italic">
                            "Map par kisin bhi marker par click karke dekhein. Humne dilli ke 16 elite spots ko interactive markers mein convert kar diya hai!"
                          </p>
                       </div>
                    </div>
                 </div>
             </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="py-12 glass mt-32 rounded-t-[50px] border-t border-white/10 text-center">
         <div className="flex items-center gap-2 text-2xl font-black tracking-tighter justify-center mb-6 opacity-60">
            <Gem className="text-indigo-400 w-8 h-8" />
            <span>DELHI ELITE</span>
         </div>
         <p className="text-slate-500 text-sm mb-4 max-w-xs mx-auto">Crafted for those who don't just want to see Delhi, but want to live it.</p>
         <div className="flex justify-center gap-8 text-xs font-bold text-slate-500 tracking-widest uppercase mb-12">
            <a href="#" className="hover:text-white transition-all">Instagram</a>
            <a href="#" className="hover:text-white transition-all">TikTok</a>
            <a href="#" className="hover:text-white transition-all">Support</a>
         </div>
         <p className="text-[10px] text-slate-700 font-bold uppercase tracking-widest">&copy; 2026 Delhi Elite. All Rights Reserved.</p>
      </footer>
    </div>
  )
}

export default App
