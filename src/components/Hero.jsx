import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <div className="relative min-h-screen overflow-hidden text-white">

      {/* BACKGROUND IMAGE */}
      <img
        src="/hero.png"   // 👈 rename your uploaded image to hero-bg.png and place in public folder
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/55"></div>

      {/* CONTENT */}
      <div className="relative z-10 min-h-screen flex items-center px-6 md:px-16">

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="max-w-2xl"
        >
          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-black leading-tight drop-shadow-2xl"
          >
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Find Your Perfect
            </span>
            <br />
            Property Directly
          </motion.h1>

          {/* Text */}
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-6 text-xl md:text-2xl text-gray-200"
          >
            No Brokers. No Hidden Fees.
          </motion.p>

          {/* Button */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <Link
              to="/search"
              className="mt-8 inline-block px-8 py-4 rounded-2xl font-bold text-lg bg-gradient-to-r from-cyan-400 to-blue-600 shadow-[0_0_30px_rgba(0,255,255,0.5)] hover:scale-105 transition"
            >
              Search Properties
            </Link>
          </motion.div>
        </motion.div>

      </div>

      {/* FLOATING BADGE */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 right-10 z-10 bg-black/70 backdrop-blur-xl border border-cyan-400 px-6 py-4 rounded-2xl shadow-xl"
      >
        <p className="text-cyan-400 font-bold text-lg">AI Smart Match</p>
        <p className="text-gray-300 text-sm">Best Homes For You</p>
      </motion.div>

    </div>
  );
}