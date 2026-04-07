<div align="center">
  <img src="public/landmarks/india_gate.png" alt="Delhi Elite Logo" width="120" height="120" style="border-radius: 50%;" />
  <h1>💎 Delhi Elite – The Experience Guide</h1>
  <p><em>Crafted for those who don't just want to see Delhi, but want to live it.</em></p>
</div>

<br />

**Delhi Elite** is an interactive, premium travel companion built with React and powered by cutting-edge AI. It transforms the way users discover, navigate, and experience the magical capital city of India. 

From exploring historic monuments to finding the fastest Metro route, and consulting an intelligent AI guide—Delhi Elite is the ultimate all-in-one trip manager.

---

## ✨ Power-Packed Features

- 🗺️ **Dilli Ka Safarnama**: Explore beautifully curated categories including `Aitihasik Virasat` (History), `Dilli ka Swad` (Food), `Shanti aur Sukun` (Spiritual), and `Bazaar-e-Dilli` (Shopping).
- 🚇 **Delhi Metro Route Finder**: A robust, built-in graph traversal engine using BFS to calculate the shortest Metro routes between any two stations across the intricate Delhi Metro network.
- 🤖 **Delhi AI Guide**: A beautiful, floating chat assistant powered by **Google Gemini 2.5 Flash**. Ask it anything about Delhi's culture, rich history, or hidden spots, and it will respond instantly in friendly Hinglish!
- ✨ **Smart Planner**: Tell the AI your duration (e.g., "5-6 Hours" or "Weekend"), your budget, and interests. It generates a strict, time-optimized itinerary, explicitly bundling extremely close locations ("paas-paas wale jagah") to save you travel time!
- 🎨 **Premium UI/UX**: Features an immersive dark mode theme, Framer Motion driven liquid animations, responsive tab-bars, and a cinematic India Gate splash screen!

## 🚀 Tech Stack

- **Frontend**: React (Vite), Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **AI Integration**: Google Gemini API (`@google/generative-ai`)

---

## 🛠️ Setup & Installation

Get Delhi Elite running locally on your machine in just a few steps!

### 1. Clone the repository
```bash
git clone https://github.com/mishraji018/Delhi-visit.git
cd Delhi-visit
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Gemini AI Keys
Create a `.env` file at the root of the project and add your Google Gemini API key:
```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

### 4. Start the Dev Server
```bash
npm run dev
```

---

## 💡 Deployment

To deploy this Vite app to platforms like Vercel or Netlify, simply:
1. Connect this GitHub repository.
2. Under "Environment Variables", inject your `VITE_GEMINI_API_KEY`.
3. Use build command `npm run build` and publish directory `dist`.

---

## ❤️ Credits & Support

**Made by Mishra_ji.. Support Your Love ❤️**

*"Dilli dilon ki haseen dastaan hai. Ghoomte raho, muskurate raho!"* ✨

If you have any feedback or face any issues, feel free to reach out via:
- **Instagram**: [@_mishra.ji_18](https://www.instagram.com/_mishra.ji_18/)
- **Email**: [pmishra2084@gmail.com](mailto:pmishra2084@gmail.com)
