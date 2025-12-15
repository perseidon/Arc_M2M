import { motion } from 'framer-motion';
import { Zap, Shield, Cpu, ArrowRight, Github, BookOpen } from 'lucide-react';

export default function LandingPage({ onStart }) {
  const features = [
    {
      icon: <Cpu className="w-6 h-6" />,
      title: "Machine-to-Machine",
      description: "Autonomous payment flow between machines without human intervention"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Permit2 Protocol",
      description: "Gasless approvals with digital signatures, optimized user experience"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Arc Testnet",
      description: "Deployed on Arc Chain - blockchain optimized for Agentic Commerce"
    }
  ];

  const workflow = [
    { step: "1", title: "Signal Generation", desc: "Machine A generates signals with value and cost data" },
    { step: "2", title: "AI Decision", desc: "Machine B analyzes and decides to accept or reject" },
    { step: "3", title: "Payment Flow", desc: "Execute onchain payment via Permit2 protocol" },
    { step: "4", title: "Onchain Events", desc: "Monitor payment events on Arc Chain in real-time" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-arc-dark-950 via-purple-950/20 to-arc-dark-950 text-arc-dark-100 overflow-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 py-12">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="inline-block mb-4"
          >
            <div className="px-4 py-2 bg-purple-500/20 border border-purple-500/30 rounded-full text-purple-400 text-sm font-medium">
              🚀 Powered by Arc Testnet
            </div>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-6xl font-extrabold mb-4"
          >
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-emerald-400 bg-clip-text text-transparent">
              ARC M2M Payment
            </span>
            <br />
            {/* <span className="text-white">Payment System</span> */}
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-lg text-neutral-400 max-w-2xl mx-auto"
          >
            Autonomous payment system between machines using Permit2 Protocol on Arc Chain.
            Gasless approvals, no manual intervention required.
          </motion.p>
        </motion.div>

        {/* Features Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="grid md:grid-cols-3 gap-6 mb-16"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-arc-navy-900/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6 hover:border-purple-500/40 transition-all"
            >
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center text-purple-400 mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-2 text-purple-400">{feature.title}</h3>
              <p className="text-neutral-400 text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Workflow */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mb-16"
        >
          <h2 className="text-3xl text-purple-400">Payment Workflow</h2>
          <div className="grid md:grid-cols-4 gap-4">
            {workflow.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 + index * 0.1 }}
                className="relative"
              >
                <div className="bg-arc-navy-900/50 backdrop-blur-sm border border-purple-500/20 rounded-xl p-5 h-full">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {item.step}
                    </div>
                    <h4 className="font-semibold text-purple-400 text-sm">{item.title}</h4>
                  </div>
                  <p className="text-neutral-400 text-xs leading-relaxed">{item.desc}</p>
                </div>
                {index < workflow.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-2 transform -translate-y-1/2 translate-x-full">
                    <ArrowRight className="w-4 h-4 text-purple-500/50" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          className="text-center"
        >
          <motion.button
            onClick={onStart}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl font-bold text-lg shadow-2xl shadow-purple-900/50 hover:shadow-purple-900/80 transition-all"
          >
            <span className="flex items-center gap-2">
              Start Demo
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                <ArrowRight className="w-5 h-5" />
              </motion.div>
            </span>
          </motion.button>

          <p className="mt-4 text-sm text-neutral-500">
            Connect your wallet to experience M2M payments on Arc Testnet
          </p>
        </motion.div>

        {/* Footer Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="mt-16 flex justify-center gap-6"
        >
          <a 
            href="#" 
            className="flex items-center gap-2 text-neutral-400 hover:text-purple-400 transition-colors text-sm"
          >
            <BookOpen className="w-4 h-4" />
            Documentation
          </a>
          <a 
            href="#" 
            className="flex items-center gap-2 text-neutral-400 hover:text-purple-400 transition-colors text-sm"
          >
            <Github className="w-4 h-4" />
            GitHub
          </a>
        </motion.div>

        {/* Tech Stack */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="mt-12 text-center"
        >
          <p className="text-xs text-neutral-600 mb-2">Built with</p>
          <div className="flex justify-center gap-4 text-neutral-500 text-xs">
            <span>Arc Chain</span>
            <span>•</span>
            <span>Permit2</span>
            <span>•</span>
            <span>USDC</span>
            <span>•</span>
            <span>Viem</span>
            <span>•</span>
            <span>React</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}