import { motion } from 'framer-motion';

const Hero = ({ onAuthClick }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero-gradient circuit-pattern">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-64 h-64 bg-neon-green opacity-5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500 opacity-5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.05, 0.08, 0.05],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
            >
              <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                Organize, Optimize, and Find
              </span>
              <br />
              <span className="bg-gradient-to-r from-neon-green to-emerald-400 bg-clip-text text-transparent">
                Your Code Snippets
              </span>
              <br />
              <span className="text-white">with AI-Powered</span>{' '}
              <span className="text-neon-green font-mono">CodeZap</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed"
            >
              Save hours every week with AI-powered tagging, smart search, and instant code organization.
              Never lose a snippet again.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.button
                onClick={onAuthClick}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-neon-green text-dark-bg font-semibold rounded-lg text-lg shadow-lg shadow-neon-green/50 hover:shadow-neon-green/70 transition-all duration-300"
              >
                Get Started for Free
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-transparent border-2 border-neon-green text-neon-green font-semibold rounded-lg text-lg hover:bg-neon-green/10 transition-all duration-300"
              >
                See a Demo
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right side - Dashboard mockup */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-neon-green/20">
              {/* Mockup placeholder - you can replace this with an actual screenshot */}
              <div className="bg-gradient-to-br from-gray-900 to-dark-blue p-6 aspect-video">
                <div className="bg-dark-bg/50 rounded-lg p-4 h-full backdrop-blur-sm border border-neon-green/10">
                  {/* Top bar */}
                  <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-700">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="ml-4 text-xs text-gray-400 font-mono">dashboard.jsx</span>
                  </div>

                  {/* Code snippets simulation */}
                  <div className="space-y-3">
                    <motion.div
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="bg-gray-800/50 rounded p-3 border-l-2 border-neon-green"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-mono text-neon-green">AI:</span>
                        <span className="text-xs text-gray-400">React Hook</span>
                      </div>
                      <div className="font-mono text-xs text-gray-300">
                        <span className="text-purple-400">const</span> [state, setState] =
                        <span className="text-blue-400"> useState</span>();
                      </div>
                    </motion.div>

                    <motion.div
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 2, delay: 0.5, repeat: Infinity }}
                      className="bg-gray-800/50 rounded p-3 border-l-2 border-blue-400"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-mono text-blue-400">AI:</span>
                        <span className="text-xs text-gray-400">API Handler</span>
                      </div>
                      <div className="font-mono text-xs text-gray-300">
                        <span className="text-purple-400">async function</span>
                        <span className="text-yellow-400"> fetchData</span>() {'{ }'}
                      </div>
                    </motion.div>

                    <motion.div
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 2, delay: 1, repeat: Infinity }}
                      className="bg-gray-800/50 rounded p-3 border-l-2 border-purple-400"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-mono text-purple-400">AI:</span>
                        <span className="text-xs text-gray-400">CSS Utility</span>
                      </div>
                      <div className="font-mono text-xs text-gray-300">
                        <span className="text-blue-400">.container</span> {'{'}
                        <span className="text-yellow-400">display</span>: flex; {'}'}
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-4 -right-4 bg-neon-green text-dark-bg px-4 py-2 rounded-lg font-mono text-sm font-semibold shadow-lg"
            >
              AI-Powered
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 1, duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-neon-green/50 rounded-full p-1">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-2 bg-neon-green rounded-full mx-auto"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
