import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Mic, Lightbulb, Users, Zap, ShieldCheck, Settings } from 'lucide-react'

interface SuggestionCard {
  id: number
  text: string
  icon: React.ReactNode
}

interface Agent {
  id: string
  name: string
  role: string
  icon: React.ReactNode
  position: {
    top?: string
    bottom?: string
    left?: string
    right?: string
  }
}

const suggestionCards: SuggestionCard[] = [
  {
    id: 1,
    text: "Explain quantum computing in simple terms",
    icon: <Lightbulb className="w-4 h-4" />
  },
  {
    id: 2,
    text: "Create a marketing strategy for a tech startup",
    icon: <Lightbulb className="w-4 h-4" />
  },
  {
    id: 3,
    text: "Help me plan a productive daily routine",
    icon: <Lightbulb className="w-4 h-4" />
  },
  {
    id: 4,
    text: "Analyze this data and provide insights",
    icon: <Lightbulb className="w-4 h-4" />
  }
]

const agents: Agent[] = [
  {
    id: 'manus',
    name: 'MANUS',
    role: 'TACTICAL AUTOMATION',
    icon: <Users className="w-6 h-6" />,
    position: { top: '20%', left: '10%' }
  },
  {
    id: 'genspark',
    name: 'GENSPARK',
    role: 'CREATIVE GENERATION',
    icon: <Zap className="w-6 h-6" />,
    position: { top: '20%', right: '10%' }
  },
  {
    id: 'abacus',
    name: 'ABACUS',
    role: 'BROWSER SIMULATION',
    icon: <ShieldCheck className="w-6 h-6" />,
    position: { bottom: '30%', left: '10%' }
  },
  {
    id: 'minimax',
    name: 'MINIMAX',
    role: 'OPTIMIZATION LOGIC',
    icon: <Settings className="w-6 h-6" />,
    position: { bottom: '30%', right: '10%' }
  }
]

interface LightningProps {
  fromX: number
  fromY: number
  toX: number
  toY: number
  delay: number
}

interface RandomLightningProps {
  delay: number
  id: string
}

const Lightning = ({ fromX, fromY, toX, toY, delay }: LightningProps) => {
  const [showBolt, setShowBolt] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setShowBolt(true)
      setTimeout(() => setShowBolt(false), 300)
    }, 2000 + delay * 500)

    return () => clearInterval(interval)
  }, [delay])

  if (!showBolt) return null

  // Calculate the path for the lightning bolt
  const midX = (fromX + toX) / 2 + (Math.random() - 0.5) * 50
  const midY = (fromY + toY) / 2 + (Math.random() - 0.5) * 50
  
  const pathData = `M ${fromX} ${fromY} Q ${midX} ${midY} ${toX} ${toY}`

  return (
    <motion.svg
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 0.7, 1, 0] }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="absolute inset-0 pointer-events-none z-20"
      style={{ width: '100%', height: '100%' }}
    >
      <motion.path
        d={pathData}
        stroke="url(#lightning-gradient)"
        strokeWidth="3"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.1, ease: "easeOut" }}
      />
      <defs>
        <linearGradient id="lightning-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00FFFF" stopOpacity="1" />
          <stop offset="50%" stopColor="#0080FF" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#00FFFF" stopOpacity="1" />
        </linearGradient>
      </defs>
    </motion.svg>
  )
}

const RandomLightning = ({ delay, id }: RandomLightningProps) => {
  const [showBolt, setShowBolt] = useState(false)
  const [pathData, setPathData] = useState('')

  useEffect(() => {
    const generateRandomPath = () => {
      const startX = Math.random() * window.innerWidth
      const startY = Math.random() * window.innerHeight
      const endX = Math.random() * window.innerWidth
      const endY = Math.random() * window.innerHeight
      
      // Create multiple control points for more erratic lightning
      const controlPoints = []
      const numPoints = 3 + Math.floor(Math.random() * 3) // 3-5 control points
      
      for (let i = 1; i < numPoints; i++) {
        const t = i / numPoints
        const baseX = startX + (endX - startX) * t
        const baseY = startY + (endY - startY) * t
        
        // Add random variations
        const variationX = (Math.random() - 0.5) * 200
        const variationY = (Math.random() - 0.5) * 200
        
        controlPoints.push(`${baseX + variationX} ${baseY + variationY}`)
      }
      
      setPathData(`M ${startX} ${startY} C ${controlPoints.join(' ')} ${endX} ${endY}`)
    }

    const interval = setInterval(() => {
      generateRandomPath()
      setShowBolt(true)
      setTimeout(() => setShowBolt(false), 200 + Math.random() * 300)
    }, 800 + delay * 200 + Math.random() * 1500) // More frequent, random intervals

    return () => clearInterval(interval)
  }, [delay])

  if (!showBolt) return null

  return (
    <motion.svg
      initial={{ opacity: 0 }}
      animate={{ 
        opacity: [0, 1, 0.3, 1, 0.5, 1, 0]
      }}
      transition={{ 
        duration: 0.2 + Math.random() * 0.3, 
        ease: "easeInOut" 
      }}
      className="fixed inset-0 pointer-events-none z-10"
      style={{ width: '100vw', height: '100vh' }}
    >
      <motion.path
        d={pathData}
        stroke="url(#random-lightning-gradient)"
        strokeWidth={2 + Math.random() * 2}
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.05 + Math.random() * 0.1, ease: "easeOut" }}
        filter="blur(0.5px)"
      />
      <motion.path
        d={pathData}
        stroke="#00FFFF"
        strokeWidth="1"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.05 + Math.random() * 0.1, ease: "easeOut" }}
        filter="drop-shadow(0 0 4px #00FFFF)"
      />
      <defs>
        <linearGradient id="random-lightning-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00FFFF" stopOpacity="0.9" />
          <stop offset="25%" stopColor="#0080FF" stopOpacity="1" />
          <stop offset="50%" stopColor="#00FFFF" stopOpacity="0.7" />
          <stop offset="75%" stopColor="#0080FF" stopOpacity="1" />
          <stop offset="100%" stopColor="#00FFFF" stopOpacity="0.9" />
        </linearGradient>
      </defs>
    </motion.svg>
  )
}

const ChatInterface = () => {
  const [inputValue, setInputValue] = useState('')
  const [isListening, setIsListening] = useState(false)

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion)
  }

  const handleSend = () => {
    if (inputValue.trim()) {
      // Handle sending message
      console.log('Sending:', inputValue)
      setInputValue('')
    }
  }

  const handleMicClick = () => {
    setIsListening(!isListening)
    // Handle voice input
  }

  return (
    <div className="min-h-screen bg-[#343541] text-white relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#343541] via-[#2d3748] to-[#1a202c]" />
      
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center pt-8 pb-4"
      >
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-cyan-400">
          Beyond Automation
        </h1>
      </motion.div>

      {/* Central Brain Area */}
      <div className="relative flex items-center justify-center" style={{ height: '70vh' }}>
        {/* Brain Container */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative z-30 flex items-center justify-center"
        >
          {/* Brain Image */}
          <div className="relative w-80 h-80 md:w-96 md:h-96 flex items-center justify-center">
            <img 
              src="/aeros-brain-graphic.png" 
              alt="AI Brain" 
              className="w-full h-full object-contain filter brightness-110 contrast-125"
            />
            
            {/* ARA M5 Overlay with Electric Text Border */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              className="absolute inset-0 flex flex-col items-center justify-center"
            >
              <motion.div 
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ 
                  duration: 0.8, 
                  delay: 1.2,
                  repeat: Infinity,
                  repeatType: "reverse",
                  repeatDelay: 3
                }}
                className="text-4xl md:text-5xl font-extrabold text-cyan-400 tracking-wider"
                style={{
                  WebkitTextStroke: '2px #00FFFF',
                  textShadow: `
                    0 0 10px #00FFFF,
                    0 0 20px #00FFFF,
                    0 0 40px #00FFFF,
                    0 0 60px #0080FF,
                    0 0 80px #0080FF,
                    2px 2px 4px rgba(0,0,0,0.8)
                  `,
                  filter: 'drop-shadow(0 0 15px #00FFFF)'
                }}
              >
                ARA M5
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        {/* Agent Cards - 4 Corners Around Brain */}
        {agents.map((agent, index) => {
          return (
            <motion.div
              key={agent.id}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.5 + index * 0.2 }}
              className="absolute z-40"
              style={agent.position}
            >
              <div className="bg-gray-800/90 backdrop-blur-sm text-white border border-cyan-700/50 rounded-2xl p-4 min-w-[200px] max-w-[220px] shadow-xl hover:shadow-cyan-500/20 transition-all duration-300 hover:scale-105">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-3 text-cyan-400">
                    {agent.icon}
                  </div>
                  <h3 className="text-lg font-bold text-cyan-300 mb-2">{agent.name}</h3>
                  <p className="text-xs text-cyan-200 uppercase tracking-wide mb-1">
                    {agent.role}
                  </p>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    {agent.id === 'manus' && 'Automates complex workflows and tactical operations with precision'}
                    {agent.id === 'genspark' && 'Generates creative content and innovative solutions instantly'}
                    {agent.id === 'abacus' && 'Simulates and tests web interactions across platforms'}
                    {agent.id === 'minimax' && 'Optimizes processes using advanced logical frameworks'}
                  </p>
                </div>
              </div>
            </motion.div>
          )
        })}

        {/* Lightning Strikes - Brain to Agents */}
        <AnimatePresence>
          {agents.map((agent, index) => {
            const brainCenterX = typeof window !== 'undefined' ? window.innerWidth / 2 : 400
            const brainCenterY = typeof window !== 'undefined' ? window.innerHeight * 0.45 : 300
            const agentX = agent.position.left ? (typeof window !== 'undefined' ? window.innerWidth * 0.15 : 150) : (typeof window !== 'undefined' ? window.innerWidth * 0.85 : 650)
            const agentY = agent.position.top ? (typeof window !== 'undefined' ? window.innerHeight * 0.25 : 200) : (typeof window !== 'undefined' ? window.innerHeight * 0.65 : 500)
            
            return (
              <Lightning
                key={`lightning-${agent.id}`}
                fromX={brainCenterX}
                fromY={brainCenterY}
                toX={agentX}
                toY={agentY}
                delay={index}
              />
            )
          })}
        </AnimatePresence>

        {/* Random Atmospheric Lightning */}
        <AnimatePresence>
          {Array.from({ length: 8 }, (_, i) => (
            <RandomLightning
              key={`random-lightning-${i}`}
              delay={i}
              id={`random-${i}`}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Suggestion Cards */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.5 }}
        className="relative z-10 px-4 mb-8"
      >
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-3">
          {suggestionCards.map((card) => (
            <motion.button
              key={card.id}
              onClick={() => handleSuggestionClick(card.text)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-gray-700/50 hover:bg-gray-600/50 text-white p-4 rounded-lg border border-gray-600/50 hover:border-cyan-500/50 transition-all duration-300 text-left group"
            >
              <div className="flex items-start gap-3">
                <div className="text-cyan-400 mt-1 group-hover:text-cyan-300 transition-colors">
                  {card.icon}
                </div>
                <span className="text-sm">{card.text}</span>
              </div>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Bottom Input Area */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 2.2 }}
        className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#343541] to-transparent z-50"
      >
        {/* Stop Doing Start Living - Above Input */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.5 }}
          className="text-center mb-4"
        >
          <motion.h2 
            animate={{ 
              textShadow: [
                '0 0 15px #00FFFF',
                '0 0 25px #00FFFF, 0 0 35px #0080FF',
                '0 0 15px #00FFFF'
              ]
            }}
            transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
            className="text-lg md:text-xl font-bold text-cyan-400"
            style={{
              WebkitTextStroke: '1px #00FFFF',
              textShadow: `
                0 0 10px #00FFFF,
                0 0 20px #00FFFF,
                0 0 30px #0080FF,
                1px 1px 2px rgba(0,0,0,0.8)
              `,
              filter: 'drop-shadow(0 0 10px #00FFFF)'
            }}
          >
            Stop Doing. Start Living
          </motion.h2>
        </motion.div>
        
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Send a message"
              className="w-full bg-gray-700 text-white p-4 pr-20 rounded-2xl border border-gray-600 focus:border-cyan-500 focus:outline-none transition-colors placeholder-gray-400"
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex gap-2">
              <button
                onClick={handleMicClick}
                className={`p-2 rounded-lg transition-colors ${
                  isListening 
                    ? 'bg-red-500 hover:bg-red-600 text-white' 
                    : 'bg-gray-600 hover:bg-gray-500 text-gray-300'
                }`}
              >
                <Mic className="w-4 h-4" />
              </button>
              <button
                onClick={handleSend}
                disabled={!inputValue.trim()}
                className="p-2 bg-cyan-600 hover:bg-cyan-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default ChatInterface
