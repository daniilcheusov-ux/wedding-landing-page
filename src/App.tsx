import { motion } from "framer-motion";

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-purple-500/20 blur-[160px] rounded-full" />
        <div className="absolute bottom-[-300px] right-[-200px] w-[600px] h-[600px] bg-cyan-500/20 blur-[140px] rounded-full" />
      </div>

      {/* Navbar */}
      <header className="relative z-10 flex items-center justify-between px-8 py-6 border-b border-white/10 backdrop-blur-xl">
        <h1 className="text-xl font-semibold tracking-wide">
          NovaAI
        </h1>

        <nav className="hidden md:flex gap-8 text-sm text-white/70">
          <a href="#">Features</a>
          <a href="#">Pricing</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </nav>

        <button className="px-5 py-2 rounded-full bg-white text-black text-sm font-medium hover:scale-105 transition">
          Get Started
        </button>
      </header>

      {/* Hero */}
      <main className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-32">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl text-sm text-white/70 mb-8">
            ✨ AI Powered Future Platform
          </div>

          <h1 className="text-6xl md:text-8xl font-black tracking-tight max-w-5xl leading-none">
            Build stunning
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              {" "}AI experiences
            </span>
          </h1>

          <p className="mt-8 text-lg text-white/60 max-w-2xl mx-auto leading-relaxed">
            Create premium websites and next-generation interfaces with
            modern AI-powered workflows and beautiful design systems.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition">
              Start Building
            </button>

            <button className="px-8 py-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl hover:bg-white/10 transition">
              Live Demo
            </button>
          </div>
        </motion.div>

      </main>
    </div>
  );
}