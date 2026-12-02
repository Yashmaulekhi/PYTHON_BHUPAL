import { useState } from 'react';
import { motion } from 'framer-motion';

// Data
const practiceTips = [
  {
    title: "Batting Practice",
    icon: "🏏",
    description: "Practice your stance, grip, and footwork daily. Focus on playing straight and watching the ball closely.",
    tips: ["Keep your head still while playing shots", "Practice against different types of bowling", "Work on your timing at the nets", "Use a bowling machine for consistent practice"]
  },
  {
    title: "Bowling Practice",
    icon: "⚾",
    description: "Develop your action, focus on line and length consistency. Build stamina and strength.",
    tips: ["Maintain a consistent run-up", "Practice your follow-through", "Work on variations (swing, spin, pace)", "Build shoulder and core strength"]
  },
  {
    title: "Fielding Practice",
    icon: "🧤",
    description: "Agility, reflexes, and throwing accuracy are key. Practice catching and ground fielding.",
    tips: ["Practice slip catching daily", "Work on your throwing arm strength", "Improve your agility with ladder drills", "Practice diving catches on soft ground"]
  },
  {
    title: "Fitness & Stamina",
    icon: "💪",
    description: "Cricket requires endurance. Build your fitness with running, strength training, and flexibility exercises.",
    tips: ["Run 3-5 km daily for stamina", "Do strength training 3 times a week", "Practice yoga for flexibility", "Stay hydrated during practice"]
  },
  {
    title: "Mental Preparation",
    icon: "🧠",
    description: "Cricket is 70% mental. Develop concentration, patience, and match awareness.",
    tips: ["Visualize your shots before playing", "Practice meditation for focus", "Watch match recordings to learn", "Stay calm under pressure"]
  },
  {
    title: "Team Practice",
    icon: "👥",
    description: "Play practice matches, work on communication, and develop team strategies.",
    tips: ["Play net sessions with team members", "Communicate during fielding", "Discuss strategies before matches", "Support and encourage teammates"]
  }
];

const bats = [
  {
    name: "English Willow Bat",
    image: "🏏",
    description: "Premium quality bat made from English willow tree. Used by professional players worldwide.",
    features: ["Lightweight & powerful", "Excellent ping and response", "Used in international cricket", "Price: ₹5,000 - ₹30,000+"],
    color: "bg-red-50 border-red-200"
  },
  {
    name: "Kashmir Willow Bat",
    image: "🏏",
    description: "Made from Kashmir willow, these bats are heavier but more affordable. Great for beginners.",
    features: ["Durable & long-lasting", "Heavier than English willow", "Budget-friendly option", "Price: ₹1,500 - ₹8,000"],
    color: "bg-amber-50 border-amber-200"
  },
  {
    name: "Tennis Ball Bat",
    image: "🏏",
    description: "Specially designed for tennis ball cricket. Lighter and smaller than professional bats.",
    features: ["Lightweight design", "Perfect for gully cricket", "Affordable for everyone", "Price: ₹500 - ₹2,000"],
    color: "bg-blue-50 border-blue-200"
  },
  {
    name: "Training/Practice Bat",
    image: "🏏",
    description: "Heavy practice bats used to build strength and improve technique during training.",
    features: ["Extra heavy for training", "Builds wrist strength", "Improves bat speed", "Price: ₹2,000 - ₹5,000"],
    color: "bg-green-50 border-green-200"
  },
  {
    name: "Short Handle (SH) Bat",
    image: "🏏",
    description: "Standard size bat for adults. Most commonly used size in professional and amateur cricket.",
    features: ["Standard adult size", "54 inches length", "Most popular size", "Used in all formats"],
    color: "bg-purple-50 border-purple-200"
  },
  {
    name: "Junior/Youth Bat",
    image: "🏏",
    description: "Smaller bats designed for young players. Available in various sizes for different age groups.",
    features: ["Size 0 to Size 6 available", "Lightweight for kids", "Age 5-15 years", "Price: ₹800 - ₹3,000"],
    color: "bg-pink-50 border-pink-200"
  }
];

const balls = [
  {
    name: "Red Leather Ball",
    image: "🔴",
    description: "Traditional red ball used in Test cricket and first-class matches. Made with cork and leather.",
    features: ["Used in Test cricket", "Hard cork core", "Leather cover with seam", "Weight: 156-163 grams"],
    color: "bg-red-50 border-red-300"
  },
  {
    name: "White Leather Ball",
    image: "⚪",
    description: "White ball used in limited-overs cricket (ODI & T20) for better visibility under floodlights.",
    features: ["Used in ODI & T20", "Better visibility at night", "Same weight as red ball", "Dew resistant coating"],
    color: "bg-gray-50 border-gray-300"
  },
  {
    name: "Pink Ball",
    image: "🩷",
    description: "Pink ball used in Day-Night Test matches. Offers better visibility in both day and night conditions.",
    features: ["Day-Night Test matches", "Visible in all conditions", "Extra lacquer coating", "Introduced in 2015"],
    color: "bg-pink-50 border-pink-300"
  },
  {
    name: "Tennis Ball",
    image: "🎾",
    description: "Rubber ball covered with felt. Used in gully cricket and casual practice sessions.",
    features: ["Gully cricket favorite", "Soft rubber core", "Felt covering", "Safe for beginners"],
    color: "bg-yellow-50 border-yellow-300"
  },
  {
    name: "Training/Heavy Ball",
    image: "⚫",
    description: "Heavier balls used for practice to build strength and improve bowling technique.",
    features: ["Extra weight for training", "Builds bowling strength", "Improves accuracy", "Used in nets practice"],
    color: "bg-slate-50 border-slate-300"
  },
  {
    name: "Soft Ball (Incrediball)",
    image: "🟡",
    description: "Very soft ball designed for young children and beginners. Safe and easy to play with.",
    features: ["Ultra soft & safe", "For kids & beginners", "Reduces injury risk", "Perfect for coaching"],
    color: "bg-orange-50 border-orange-300"
  }
];

const quotes = [
  {
    text: "Cricket is a game of glorious uncertainties.",
    author: "Sir Donald Bradman",
    role: "Greatest Batsman Ever",
    emoji: "🇦🇺"
  },
  {
    text: "I have failed at times, but I never stopped trying.",
    author: "Sachin Tendulkar",
    role: "Master Blaster",
    emoji: "🇮🇳"
  },
  {
    text: "The game is not about how you start, it's about how you finish.",
    author: "Virat Kohli",
    role: "Run Machine",
    emoji: "🇮🇳"
  },
  {
    text: "Cricket is not just a sport, it's a religion in India.",
    author: "Sunil Gavaskar",
    role: "Little Master",
    emoji: "🇮🇳"
  },
  {
    text: "I am not a crook, I am a cricketer.",
    author: "Shane Warne",
    role: "King of Spin",
    emoji: "🇦🇺"
  },
  {
    text: "You only lose when you stop trying.",
    author: "MS Dhoni",
    role: "Captain Cool",
    emoji: "🇮🇳"
  },
  {
    text: "Hard work beats talent when talent doesn't work hard.",
    author: "Wasim Akram",
    role: "King of Swing",
    emoji: "🇵🇰"
  },
  {
    text: "The art of cricket is to play straight and keep it simple.",
    author: "Ricky Ponting",
    role: "Australian Legend",
    emoji: "🇦🇺"
  },
  {
    text: "Pressure is a privilege. Embrace it and perform.",
    author: "Brian Lara",
    role: "Prince of Trinidad",
    emoji: "🇹🇹"
  },
  {
    text: "Cricket is the only game where a gentleman can be both a warrior and a scholar.",
    author: "Rahul Dravid",
    role: "The Wall",
    emoji: "🇮🇳"
  },
  {
    text: "It's not whether you get knocked down, it's whether you get up again.",
    author: "Viv Richards",
    role: "Master Blaster of Windies",
    emoji: "🇧🇧"
  },
  {
    text: "The beauty of cricket is that anyone can play it, anywhere, anytime.",
    author: "Anil Kumble",
    role: "Spin Legend",
    emoji: "🇮🇳"
  }
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <nav className="bg-cricket-dark text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-3xl">🏏</span>
          <span className="text-xl font-bold">Cricket World</span>
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6">
          <a href="#home" className="hover:text-cricket-gold transition">Home</a>
          <a href="#practice" className="hover:text-cricket-gold transition">Practice</a>
          <a href="#bats" className="hover:text-cricket-gold transition">Bats</a>
          <a href="#balls" className="hover:text-cricket-gold transition">Balls</a>
          <a href="#quotes" className="hover:text-cricket-gold transition">Quotes</a>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-2xl" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-cricket-dark px-4 pb-4 flex flex-col gap-3">
          <a href="#home" className="hover:text-cricket-gold transition" onClick={() => setIsOpen(false)}>Home</a>
          <a href="#practice" className="hover:text-cricket-gold transition" onClick={() => setIsOpen(false)}>Practice</a>
          <a href="#bats" className="hover:text-cricket-gold transition" onClick={() => setIsOpen(false)}>Bats</a>
          <a href="#balls" className="hover:text-cricket-gold transition" onClick={() => setIsOpen(false)}>Balls</a>
          <a href="#quotes" className="hover:text-cricket-gold transition" onClick={() => setIsOpen(false)}>Quotes</a>
        </div>
      )}
    </nav>
  );
}

function HeroSection() {
  return (
    <section id="home" className="hero-gradient text-white py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'url(https://image.qwenlm.ai/generated-images/4a3f619a-0bbd-4bb0-b01f-6843902cae9c/_result.png)', backgroundSize: 'cover', backgroundPosition: 'center'}}></div>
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
          className="text-xl md:text-2xl mb-8 text-green-100"
        >
          Your ultimate guide to cricket practice, equipment & inspiration
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <a href="#practice" className="bg-cricket-gold text-white px-6 py-3 rounded-full font-semibold hover:bg-yellow-500 transition shadow-lg">
            🏏 Practice Tips
          </a>
          <a href="#bats" className="bg-white text-cricket-dark px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition shadow-lg">
            🏏 Explore Bats
          </a>
          <a href="#quotes" className="bg-cricket-light text-white px-6 py-3 rounded-full font-semibold hover:bg-green-400 transition shadow-lg">
            💬 Famous Quotes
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
          <h2 className="text-4xl md:text-5xl font-bold text-cricket-dark mb-4">🏏 Cricket Practice Guide</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">Master the game with these essential practice tips for batting, bowling, fielding and more!</p>
          <div className="section-divider w-32 mx-auto mt-6"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {practiceTips.map((tip, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="practice-card rounded-xl p-6 border border-blue-100 card-hover"
            >
              <div className="text-4xl mb-4">{tip.icon}</div>
              <h3 className="text-xl font-bold text-cricket-dark mb-2">{tip.title}</h3>
              <p className="text-gray-600 mb-4">{tip.description}</p>
              <ul className="space-y-2">
                {tip.tips.map((t, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="text-cricket-light mt-0.5">✓</span>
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
          <h2 className="text-4xl md:text-5xl font-bold text-cricket-dark mb-4">🏏 Types of Cricket Bats</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">Choose the right bat for your game. From professional English willow to gully cricket specials!</p>
          <div className="section-divider w-32 mx-auto mt-6"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bats.map((bat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`rounded-xl p-6 border card-hover ${bat.color}`}
            >
              <div className="text-5xl mb-4 text-center">{bat.image}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2 text-center">{bat.name}</h3>
              <p className="text-gray-600 text-sm mb-4 text-center">{bat.description}</p>
              <ul className="space-y-2">
                {bat.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="text-cricket-red mt-0.5">🏏</span>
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
          <h2 className="text-4xl md:text-5xl font-bold text-cricket-dark mb-4">⚾ Types of Cricket Balls</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">Different balls for different formats and levels of cricket. Know your equipment!</p>
          <div className="section-divider w-32 mx-auto mt-6"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {balls.map((ball, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`rounded-xl p-6 border card-hover ${ball.color}`}
            >
              <div className="text-5xl mb-4 text-center">{ball.image}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2 text-center">{ball.name}</h3>
              <p className="text-gray-600 text-sm mb-4 text-center">{ball.description}</p>
              <ul className="space-y-2">
                {ball.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="text-cricket-green mt-0.5">●</span>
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
          <h2 className="text-4xl md:text-5xl font-bold text-cricket-dark mb-4">💬 Famous Cricket Quotes</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">Words of wisdom from cricket legends that inspire millions around the world!</p>
          <div className="section-divider w-32 mx-auto mt-6"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quotes.map((quote, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="quote-card rounded-xl p-6 card-hover"
            >
              <div className="text-3xl mb-3">{quote.emoji}</div>
              <p className="text-gray-800 italic text-lg mb-4 leading-relaxed">"{quote.text}"</p>
              <div className="border-t border-amber-200 pt-3">
                <p className="font-bold text-cricket-dark">{quote.author}</p>
                <p className="text-sm text-gray-500">{quote.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-cricket-dark text-white py-10 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <div className="text-4xl mb-4">🏏</div>
        <h3 className="text-2xl font-bold mb-2">Cricket World</h3>
        <p className="text-green-200 mb-6">Your ultimate guide to cricket practice, equipment & inspiration</p>
        <div className="flex justify-center gap-6 mb-6">
          <a href="#home" className="hover:text-cricket-gold transition">Home</a>
          <a href="#practice" className="hover:text-cricket-gold transition">Practice</a>
          <a href="#bats" className="hover:text-cricket-gold transition">Bats</a>
          <a href="#balls" className="hover:text-cricket-gold transition">Balls</a>
          <a href="#quotes" className="hover:text-cricket-gold transition">Quotes</a>
        </div>
        <div className="border-t border-green-800 pt-6">
          <p className="text-green-300 text-sm">© 2024 Cricket World. Made with ❤️ for cricket lovers everywhere!</p>
          <p className="text-green-400 text-xs mt-2">🏏 Play Hard. Play Fair. Play Cricket. 🏏</p>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <PracticeSection />
      <BatsSection />
      <BallsSection />
      <QuotesSection />
      <Footer />
    </div>
  );
}

export default App;
