// src/pages/About.jsx

import { motion } from "framer-motion";
import {
  Building2,
  ShieldCheck,
  PhoneCall,
  Search,
  Home,
  Landmark,
  Store,
  Users,
  BadgeCheck,
  Rocket,
} from "lucide-react";

export default function About() {
  const features = [
    {
      icon: <Home size={28} />,
      title: "Rent Properties",
      desc: "Find apartments, houses, villas, PGs and co-living spaces easily.",
    },
    {
      icon: <Building2 size={28} />,
      title: "Buy Homes",
      desc: "Explore flats, plots, villas and ready-to-move homes.",
    },
    {
      icon: <Store size={28} />,
      title: "Commercial Spaces",
      desc: "Offices, shops, warehouses and business properties available.",
    },
    {
      icon: <Users size={28} />,
      title: "Direct Owner Contact",
      desc: "Connect directly with owners for faster deals.",
    },
    {
      icon: <ShieldCheck size={28} />,
      title: "Verified Listings",
      desc: "Trusted and genuine property listings for safe browsing.",
    },
    {
      icon: <Search size={28} />,
      title: "Smart Search",
      desc: "Use advanced filters to find the perfect property quickly.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-black to-slate-950 text-white">

      {/* HERO */}
      <section className="relative px-6 md:px-16 py-20 overflow-hidden">
        <div className="absolute top-10 left-10 w-72 h-72 bg-cyan-500/20 blur-[130px] rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-pink-500/20 blur-[130px] rounded-full"></div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center max-w-4xl mx-auto"
        >
          <p className="text-cyan-400 font-semibold tracking-[4px] uppercase">
            About Stay Deal
          </p>

          <h1 className="text-5xl md:text-7xl font-black mt-4 leading-tight">
            Your Trusted
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              {" "}Real Estate{" "}
            </span>
            Partner
          </h1>

          <p className="text-gray-300 text-lg md:text-xl mt-6 leading-relaxed">
            Stay Deal is a smart property platform where users can buy, sell,
            rent and discover commercial spaces directly with genuine owners.
          </p>
        </motion.div>
      </section>

      {/* MISSION */}
      <section className="px-6 md:px-16 py-10">
        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl shadow-xl">
            <Rocket className="text-cyan-400 mb-4" size={34} />
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-gray-300 leading-8">
              We aim to remove the hassle of traditional property searching by
              offering a modern, transparent and easy-to-use platform where
              everyone can find the right property confidently.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl shadow-xl">
            <BadgeCheck className="text-pink-400 mb-4" size={34} />
            <h2 className="text-3xl font-bold mb-4">Why Choose Us?</h2>

            <ul className="space-y-3 text-gray-300">
              <li>✔ No hidden charges</li>
              <li>✔ Direct owner interaction</li>
              <li>✔ Fast & smart search filters</li>
              <li>✔ Verified property listings</li>
              <li>✔ Attractive modern experience</li>
              <li>✔ Safe & reliable platform</li>
            </ul>
          </div>

        </div>
      </section>

      {/* FEATURES */}
      <section className="px-6 md:px-16 py-14">
        <h2 className="text-4xl font-bold text-center mb-12">
          What We Offer
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl shadow-xl"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center mb-5">
                {item.icon}
              </div>

              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-300">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* VISION */}
      <section className="px-6 md:px-16 pb-20">
        <div className="rounded-3xl bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 border border-cyan-400/20 p-10 text-center">

          <Landmark className="mx-auto text-cyan-400 mb-5" size={38} />

          <h2 className="text-4xl font-bold mb-5">Our Vision</h2>

          <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-8">
            We aim to become one of the most trusted digital property platforms
            where every user can find the right place to live, work or invest.
          </p>

          <p className="mt-8 text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Stay Deal – Find Your Perfect Property Directly.
          </p>
        </div>
      </section>
    </div>
  );
}