import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// ==================== DATA (Same as FastAPI Backend) ====================

const practiceTips = [
  {
    id: 1,
    title: "Batting Practice",
    icon: "🏏",
    description: "Practice your stance, grip, and footwork daily. Focus on playing straight and watching the ball closely.",
    tips: ["Keep your head still while playing shots", "Practice against different types of bowling", "Work on your timing at the nets", "Use a bowling machine for consistent practice"]
  },
  {
    id: 2,
    title: "Bowling Practice",
    icon: "⚾",
    description: "Develop your action, focus on line and length consistency. Build stamina and strength.",
    tips: ["Maintain a consistent run-up", "Practice your follow-through", "Work on variations (swing, spin, pace)", "Build shoulder and core strength"]
  },
  {
    id: 3,
    title: "Fielding Practice",
    icon: "🧤",
    description: "Agility, reflexes, and throwing accuracy are key. Practice catching and ground fielding.",
    tips: ["Practice slip catching daily", "Work on your throwing arm strength", "Improve your agility with ladder drills", "Practice diving catches on soft ground"]
  },
  {
    id: 4,
    title: "Fitness & Stamina",
    icon: "💪",
    description: "Cricket requires endurance. Build your fitness with running, strength training, and flexibility exercises.",
    tips: ["Run 3-5 km daily for stamina", "Do strength training 3 times a week", "Practice yoga for flexibility", "Stay hydrated during practice"]
  },
  {
    id: 5,
    title: "Mental Preparation",
    icon: "🧠",
    description: "Cricket is 70% mental. Develop concentration, patience, and match awareness.",
    tips: ["Visualize your shots before playing", "Practice meditation for focus", "Watch match recordings to learn", "Stay calm under pressure"]
  },
  {
    id: 6,
    title: "Team Practice",
    icon: "👥",
    description: "Play practice matches, work on communication, and develop team strategies.",
    tips: ["Play net sessions with team members", "Communicate during fielding", "Discuss strategies before matches", "Support and encourage teammates"]
  }
];

const bats = [
  { id: 1, name: "English Willow Bat", description: "Premium quality bat made from English willow tree. Used by professional players worldwide.", features: ["Lightweight & powerful", "Excellent ping and response", "Used in international cricket", "Grades: Grade 1 to Grade 4"], price: "₹5,000 - ₹30,000+" },
  { id: 2, name: "Kashmir Willow Bat", description: "Made from Kashmir willow, heavier but affordable. Great for beginners and intermediate players.", features: ["Durable & long-lasting", "Heavier than English willow", "Budget-friendly option", "Good for practice sessions"], price: "₹1,500 - ₹8,000" },
  { id: 3, name: "Tennis Ball Bat", description: "Specially designed for tennis ball cricket. Lighter and smaller. Perfect for gully cricket.", features: ["Lightweight design", "Perfect for gully cricket", "Affordable for everyone", "Flat face for powerful shots"], price: "₹500 - ₹2,000" },
  { id: 4, name: "Training/Practice Bat", description: "Heavy practice bats used to build strength and improve technique during training.", features: ["Extra heavy for training", "Builds wrist strength", "Improves bat speed", "Used by coaches for drills"], price: "₹2,000 - ₹5,000" },
  { id: 5, name: "Short Handle (SH) Bat", description: "Standard size bat for adults. Most commonly used size in professional cricket worldwide.", features: ["Standard adult size", "54 inches length", "Most popular size", "Used in all formats"], price: "₹3,000 - ₹25,000" },
  { id: 6, name: "Junior/Youth Bat", description: "Smaller bats designed for young players. Available in various sizes for different age groups.", features: ["Size 0 to Size 6 available", "Lightweight for kids", "Age 5-15 years", "Helps develop proper technique"], price: "₹800 - ₹3,000" }
];

const balls = [
  { id: 1, name: "Red Leather Ball", icon: "🔴", description: "Traditional red ball used in Test cricket and first-class matches. Made with cork core and leather cover.", features: ["Used in Test cricket", "Hard cork core", "Leather cover with seam", "Swings more in overcast conditions"], used_in: "Test Cricket & First-Class" },
  { id: 2, name: "White Leather Ball", icon: "⚪", description: "White ball used in limited-overs cricket (ODI & T20) for better visibility under floodlights.", features: ["Used in ODI & T20", "Better visibility at night", "Same weight as red ball", "Dew resistant coating"], used_in: "ODI & T20 Cricket" },
  { id: 3, name: "Pink Ball", icon: "🩷", description: "Pink ball used in Day-Night Test matches. Better visibility in both day and night conditions.", features: ["Day-Night Test matches", "Visible in all conditions", "Extra lacquer coating", "First used in 2015"], used_in: "Day-Night Test Matches" },
  { id: 4, name: "Tennis Ball", icon: "🎾", description: "Rubber ball covered with felt. Most popular for gully cricket and casual practice sessions.", features: ["Gully cricket favorite", "Soft rubber core", "Felt covering", "Safe for beginners"], used_in: "Gully Cricket & Practice" },
  { id: 5, name: "Training/Heavy Ball", icon: "⚫", description: "Heavier balls used for practice to build bowling strength and improve accuracy.", features: ["Extra weight for training", "Builds bowling strength", "Improves accuracy", "Used in nets practice"], used_in: "Training & Nets" },
  { id: 6, name: "Soft Ball (Incrediball)", icon: "🟡", description: "Very soft ball designed for young children and beginners. Reduces injury risk.", features: ["Ultra soft & safe", "For kids & beginners", "Reduces injury risk", "Perfect for coaching"], used_in: "Kids & Coaching" }
];

const quotes = [
  { text: "Cricket is a game of glorious uncertainties.", author: "Sir Donald Bradman", role: "Greatest Batsman Ever", emoji: "🇦🇺" },
  { text: "I have failed at times, but I never stopped trying.", author: "Sachin Tendulkar", role: "Master Blaster - India", emoji: "🇮🇳" },
  { text: "The game is not about how you start, it's about how you finish.", author: "Virat Kohli", role: "Run Machine - India", emoji: "🇮🇳" },
  { text: "Cricket is not just a sport, it's a religion in India.", author: "Sunil Gavaskar", role: "Little Master - India", emoji: "🇮🇳" },
  { text: "I am not a crook, I am a cricketer.", author: "Shane Warne", role: "King of Spin - Australia", emoji: "🇦🇺" },
  { text: "You only lose when you stop trying.", author: "MS Dhoni", role: "Captain Cool - India", emoji: "🇮🇳" },
  { text: "Hard work beats talent when talent doesn't work hard.", author: "Wasim Akram", role: "King of Swing - Pakistan", emoji: "🇵🇰" },
  { text: "The art of cricket is to play straight and keep it simple.", author: "Ricky Ponting", role: "Australian Legend", emoji: "🇦🇺" },
  { text: "Pressure is a privilege. Embrace it and perform.", author: "Brian Lara", role: "Prince of Trinidad", emoji: "🇹🇹" },
  { text: "Cricket is the only game where a gentleman can be both a warrior and a scholar.", author: "Rahul Dravid", role: "The Wall - India", emoji: "🇮🇳" },
  { text: "It's not whether you get knocked down, it's whether you get up again.", author: "Viv Richards", role: "Master of West Indies", emoji: "🇧🇧" },
  { text: "The beauty of cricket is that anyone can play it, anywhere, anytime.", author: "Anil Kumble", role: "Spin Legend - India", emoji: "🇮🇳" }
];

// ==================== COMPONENTS ====================

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <nav className="bg-green-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-3xl">🏏</span>
          <span className="text-xl font-bold">Cricket World</span>
          <span className="hidden sm:inline text-xs bg-yellow-500 text-white px-2 py-0.5 rounded-full ml-2">FastAPI + Python</span>
        </div>
        
        <div className="hidden md:flex gap-6">
          <a href="#home" className="hover:text-yellow-400 transition">Home</a>
          <a href="#practice" className="hover:text-yellow-400 transition">Practice</a>
          <a href="#bats" className="hover:text-yellow-400 transition">Bats</a>
          <a href="#balls" className="hover:text-yellow-400 transition">Balls</a>
          <a href="#quotes" className="hover:text-yellow-400 transition">Quotes</a>
          <a href="#api" className="hover:text-yellow-400 transition">API</a>
        </div>

        <button className="md:hidden text-2xl" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-green-900 px-4 pb-4 flex flex-col gap-3">
          <a href="#home" className="hover:text-yellow-400 transition" onClick={() => setIsOpen(false)}>Home</a>
          <a href="#practice" className="hover:text-yellow-400 transition" onClick={() => setIsOpen(false)}>Practice</a>
          <a href="#bats" className="hover:text-yellow-400 transition" onClick={() => setIsOpen(false)}>Bats</a>
          <a href="#balls" className="hover:text-yellow-400 transition" onClick={() => setIsOpen(false)}>Balls</a>
          <a href="#quotes" className="hover:text-yellow-400 transition" onClick={() => setIsOpen(false)}>Quotes</a>
          <a href="#api" className="hover:text-yellow-400 transition" onClick={() => setIsOpen(false)}>API Docs</a>
        </div>
      )}
    </nav>
  );
}

function HeroSection() {
  return (
    <section id="home" className="bg-gradient-to-br from-green-900 via-green-700 to-green-500 text-white py-20 px-4 relative overflow-hidden">
      <div className="absolute top-10 right-10 text-8xl opacity-20 animate-bounce-slow">🏏</div>
      <div className="absolute bottom-10 left-10 text-6xl opacity-20 animate-spin-slow">⚾</div>
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.h1 
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold mb-6"
        >
          🏏 Cricket World
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-xl md:text-2xl mb-4 text-green-100"
        >
          Your ultimate guide to cricket practice, equipment & inspiration
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-sm md:text-base mb-8 text-green-200 bg-green-800/50 inline-block px-4 py-2 rounded-full"
        >
          🐍 Powered by Python + FastAPI | 📡 RESTful API Available
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <a href="#practice" className="bg-yellow-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-yellow-600 transition shadow-lg">
            🏏 Practice Tips
          </a>
          <a href="#bats" className="bg-white text-green-900 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition shadow-lg">
            🏏 Explore Bats
          </a>
          <a href="#api" className="bg-green-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-600 transition shadow-lg">
            📡 View API
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function PracticeSection() {
  return (
    <section id="practice" className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-green-900 mb-4">🏏 Cricket Practice Guide</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">Master the game with these essential practice tips!</p>
          <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-green-700 to-transparent mx-auto mt-6"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {practiceTips.map((tip, index) => (
            <motion.div
              key={tip.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100 card-hover"
            >
              <div className="text-4xl mb-4">{tip.icon}</div>
              <h3 className="text-xl font-bold text-green-900 mb-2">{tip.title}</h3>
              <p className="text-gray-600 mb-4">{tip.description}</p>
              <ul className="space-y-2">
                {tip.tips.map((t, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="text-green-500 mt-0.5">✓</span>
                    {t}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BatsSection() {
  return (
    <section id="bats" className="py-16 px-4 bg-gradient-to-b from-red-50 to-white">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-green-900 mb-4">🏏 Types of Cricket Bats</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">Choose the right bat for your game!</p>
          <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-green-700 to-transparent mx-auto mt-6"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bats.map((bat, index) => (
            <motion.div
              key={bat.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-6 border border-red-100 card-hover"
            >
              <div className="text-5xl mb-4 text-center">🏏</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2 text-center">{bat.name}</h3>
              <p className="text-gray-600 text-sm mb-4 text-center">{bat.description}</p>
              <div className="bg-red-100 rounded-lg p-3 mb-4">
                <p className="text-sm font-semibold text-red-700">💰 Price: {bat.price}</p>
              </div>
              <ul className="space-y-2">
                {bat.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="text-red-500 mt-0.5">🏏</span>
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BallsSection() {
  return (
    <section id="balls" className="py-16 px-4 bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-green-900 mb-4">⚾ Types of Cricket Balls</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">Different balls for different formats!</p>
          <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-green-700 to-transparent mx-auto mt-6"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {balls.map((ball, index) => (
            <motion.div
              key={ball.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-100 card-hover"
            >
              <div className="text-5xl mb-4 text-center">{ball.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2 text-center">{ball.name}</h3>
              <p className="text-gray-600 text-sm mb-4 text-center">{ball.description}</p>
              <div className="bg-green-100 rounded-lg p-3 mb-4">
                <p className="text-sm font-semibold text-green-700">🏆 {ball.used_in}</p>
              </div>
              <ul className="space-y-2">
                {ball.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="text-green-600 mt-0.5">●</span>
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function QuotesSection() {
  return (
    <section id="quotes" className="py-16 px-4 bg-gradient-to-b from-amber-50 to-white">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-green-900 mb-4">💬 Famous Cricket Quotes</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">Words of wisdom from cricket legends!</p>
          <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-green-700 to-transparent mx-auto mt-6"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quotes.map((quote, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-6 border-l-4 border-yellow-500 card-hover"
            >
              <div className="text-3xl mb-3">{quote.emoji}</div>
              <p className="text-gray-800 italic text-lg mb-4 leading-relaxed">"{quote.text}"</p>
              <div className="border-t border-amber-200 pt-3">
                <p className="font-bold text-green-900">{quote.author}</p>
                <p className="text-sm text-gray-500">{quote.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function APISection() {
  const endpoints = [
    { method: "GET", path: "/", desc: "Home Page (HTML Website)" },
    { method: "GET", path: "/api/practice-tips", desc: "Get all practice tips" },
    { method: "GET", path: "/api/practice-tips/{id}", desc: "Get specific tip by ID" },
    { method: "GET", path: "/api/bats", desc: "Get all cricket bats" },
    { method: "GET", path: "/api/bats/{id}", desc: "Get specific bat by ID" },
    { method: "GET", path: "/api/balls", desc: "Get all cricket balls" },
    { method: "GET", path: "/api/balls/{id}", desc: "Get specific ball by ID" },
    { method: "GET", path: "/api/quotes", desc: "Get all cricket quotes" },
    { method: "GET", path: "/api/quotes/random", desc: "Get a random quote" },
    { method: "GET", path: "/api/quotes/{id}", desc: "Get specific quote by ID" },
    { method: "GET", path: "/api/search?query=...", desc: "Search all cricket data" },
  ];

  return (
    <section id="api" className="py-16 px-4 bg-gradient-to-b from-gray-900 to-gray-800 text-white">
      <div className="max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">📡 FastAPI Backend</h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Python + FastAPI se bana hua RESTful API. Server chalao aur ye endpoints use karo!
          </p>
          <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mt-6"></div>
        </motion.div>

        {/* How to Run */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gray-700/50 rounded-xl p-6 mb-8 border border-gray-600"
        >
          <h3 className="text-xl font-bold text-yellow-400 mb-4">🚀 How to Run (Terminal mein ye commands chalao):</h3>
          <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm space-y-2">
            <p className="text-green-400"># Step 1: Install dependencies</p>
            <p className="text-white">pip install -r requirements.txt</p>
            <p className="text-green-400 mt-3"># Step 2: Run the server</p>
            <p className="text-white">python main.py</p>
            <p className="text-green-400 mt-3"># Step 3: Open browser</p>
            <p className="text-yellow-300">http://localhost:8000</p>
            <p className="text-green-400 mt-3"># API Documentation (Swagger UI)</p>
            <p className="text-yellow-300">http://localhost:8000/docs</p>
          </div>
        </motion.div>

        {/* API Endpoints Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gray-700/50 rounded-xl p-6 border border-gray-600"
        >
          <h3 className="text-xl font-bold text-yellow-400 mb-4">📋 API Endpoints:</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-600">
                  <th className="py-2 px-3 text-yellow-400">Method</th>
                  <th className="py-2 px-3 text-yellow-400">Endpoint</th>
                  <th className="py-2 px-3 text-yellow-400">Description</th>
                </tr>
              </thead>
              <tbody>
                {endpoints.map((ep, i) => (
                  <tr key={i} className="border-b border-gray-700 hover:bg-gray-600/30">
                    <td className="py-2 px-3">
                      <span className="bg-green-600 text-white text-xs px-2 py-1 rounded">{ep.method}</span>
                    </td>
                    <td className="py-2 px-3 font-mono text-sm text-blue-300">{ep.path}</td>
                    <td className="py-2 px-3 text-gray-300 text-sm">{ep.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Tech Stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { name: "Python", icon: "🐍", color: "bg-blue-600" },
            { name: "FastAPI", icon: "⚡", color: "bg-green-600" },
            { name: "Jinja2", icon: "📄", color: "bg-red-600" },
            { name: "Uvicorn", icon: "🦄", color: "bg-purple-600" }
          ].map((tech, i) => (
            <div key={i} className={`${tech.color} rounded-xl p-4 text-center`}>
              <div className="text-3xl mb-2">{tech.icon}</div>
              <p className="font-semibold">{tech.name}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-green-900 text-white py-10 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <div className="text-4xl mb-4">🏏</div>
        <h3 className="text-2xl font-bold mb-2">Cricket World</h3>
        <p className="text-green-200 mb-2">Your ultimate guide to cricket practice, equipment & inspiration</p>
        <p className="text-green-400 text-sm mb-6">🐍 Built with Python + FastAPI | 🎨 Styled with Tailwind CSS</p>
        <div className="flex justify-center gap-6 mb-6">
          <a href="#home" className="hover:text-yellow-400 transition">Home</a>
          <a href="#practice" className="hover:text-yellow-400 transition">Practice</a>
          <a href="#bats" className="hover:text-yellow-400 transition">Bats</a>
          <a href="#balls" className="hover:text-yellow-400 transition">Balls</a>
          <a href="#quotes" className="hover:text-yellow-400 transition">Quotes</a>
        </div>
        <div className="border-t border-green-700 pt-6">
          <p className="text-green-300 text-sm">© 2024 Cricket World. Made with ❤️ for cricket lovers!</p>
          <p className="text-green-400 text-xs mt-2">🏏 Play Hard. Play Fair. Play Cricket. 🏏</p>
        </div>
      </div>
    </footer>
  );
}

// ==================== MAIN APP ====================

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <PracticeSection />
      <BatsSection />
      <BallsSection />
      <QuotesSection />
      <APISection />
      <Footer />
    </div>
  );
}

export default App;
