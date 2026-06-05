
import { useState } from "react";
import {
  ChevronDown,
  User,
  MapPin,
  Home,
  Building2,
  Landmark,
  BedDouble,
  Store,
  Phone,
  Info,
  Shield,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(null);

  const menuStyle =
    "absolute top-14 left-0 w-80 rounded-3xl border border-white/30 bg-white/95 backdrop-blur-xl shadow-2xl p-5 z-50";

  const menuItem =
    "flex gap-3 items-start p-3 rounded-2xl hover:bg-blue-50 transition";

  return (
    <nav className="sticky top-0 z-50 px-6 md:px-10 py-4 bg-transparent">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4 rounded-full border border-white/20 shadow-2xl bg-gradient-to-r from-pink-200/90 via-sky-200/90 to-cyan-200/90 backdrop-blur-xl">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 text-2xl font-bold text-blue-700">
          <img
            src="/logo.png"
            alt="Stay Deal"
            className="w-10 h-10 rounded-full border-2 border-pink-500 shadow-md"
          />
          Stay Deal
        </Link>

        {/* Menu */}
        <ul className="hidden md:flex gap-8 text-gray-700 font-semibold">

          {/* RENT */}
          <li
            className="relative cursor-pointer"
            onMouseEnter={() => setOpenMenu("rent")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <div className="flex items-center gap-1 hover:text-blue-600">
              Rent <ChevronDown size={16} />
            </div>

            <AnimatePresence>
              {openMenu === "rent" && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={menuStyle}
                >
                  <h3 className="font-bold text-lg text-blue-700 mb-4">
                    Rent Properties
                  </h3>

                  <Link to="/search?type=apartment" className={menuItem}>
                    <Building2 className="text-blue-600" />
                    <div>
                      <p className="font-semibold">Apartment</p>
                      <p className="text-sm text-gray-500">1BHK, 2BHK flats.</p>
                    </div>
                  </Link>

                  <Link to="/search?type=house" className={menuItem}>
                    <Home className="text-pink-500" />
                    <div>
                      <p className="font-semibold">House</p>
                      <p className="text-sm text-gray-500">Family homes.</p>
                    </div>
                  </Link>

                  <Link to="/search?type=villa" className={menuItem}>
                    <MapPin className="text-cyan-500" />
                    <div>
                      <p className="font-semibold">Villa</p>
                      <p className="text-sm text-gray-500">Luxury living.</p>
                    </div>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </li>

          {/* BUY */}
          <li
            className="relative cursor-pointer"
            onMouseEnter={() => setOpenMenu("buy")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <div className="flex items-center gap-1 hover:text-blue-600">
              Buy <ChevronDown size={16} />
            </div>

            <AnimatePresence>
              {openMenu === "buy" && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={menuStyle}
                >
                  <h3 className="font-bold text-lg text-blue-700 mb-4">
                    Buy Properties
                  </h3>

                  <Link to="/search?buy=flat" className={menuItem}>
                    <Building2 className="text-blue-600" />
                    <div>
                      <p className="font-semibold">Flats</p>
                      <p className="text-sm text-gray-500">Top city flats.</p>
                    </div>
                  </Link>

                  <Link to="/search?buy=plot" className={menuItem}>
                    <Landmark className="text-cyan-500" />
                    <div>
                      <p className="font-semibold">Plots</p>
                      <p className="text-sm text-gray-500">Investment land.</p>
                    </div>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </li>

          {/* SELL */}
          <li
            className="relative cursor-pointer"
            onMouseEnter={() => setOpenMenu("sell")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <div className="flex items-center gap-1 hover:text-blue-600">
              Sell <ChevronDown size={16} />
            </div>

            <AnimatePresence>
              {openMenu === "sell" && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={menuStyle}
                >
                  <h3 className="font-bold text-lg text-blue-700 mb-4">
                    Sell Property
                  </h3>

                  <Link to="/post-property" className={menuItem}>
                    <Home className="text-pink-500" />
                    <div>
                      <p className="font-semibold">Sell House</p>
                      <p className="text-sm text-gray-500">
                        List your home easily.
                      </p>
                    </div>
                  </Link>

                  <Link to="/post-property?type=plot" className={menuItem}>
                    <Landmark className="text-cyan-500" />
                    <div>
                      <p className="font-semibold">Sell Plot</p>
                      <p className="text-sm text-gray-500">
                        Reach genuine buyers.
                      </p>
                    </div>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </li>

          {/* PG & CO-LIVING */}
          <li
            className="relative cursor-pointer"
            onMouseEnter={() => setOpenMenu("pg")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <div className="flex items-center gap-1 hover:text-blue-600">
              PG & Co-Living <ChevronDown size={16} />
            </div>

            <AnimatePresence>
              {openMenu === "pg" && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={menuStyle}
                >
                  <h3 className="font-bold text-lg text-blue-700 mb-4">
                    PG & Shared Living
                  </h3>

                  <Link to="/search?pg=boys" className={menuItem}>
                    <User className="text-blue-600" />
                    <div>
                      <p className="font-semibold">Boys PG</p>
                      <p className="text-sm text-gray-500">
                        Affordable rooms.
                      </p>
                    </div>
                  </Link>

                  <Link to="/search?pg=girls" className={menuItem}>
                    <BedDouble className="text-pink-500" />
                    <div>
                      <p className="font-semibold">Girls PG</p>
                      <p className="text-sm text-gray-500">
                        Safe & secure stay.
                      </p>
                    </div>
                  </Link>

                  <Link to="/search?pg=coliving" className={menuItem}>
                    <Building2 className="text-cyan-500" />
                    <div>
                      <p className="font-semibold">Co-Living</p>
                      <p className="text-sm text-gray-500">
                        Shared premium spaces.
                      </p>
                    </div>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </li>

          {/* COMMERCIAL */}
          <li
            className="relative cursor-pointer"
            onMouseEnter={() => setOpenMenu("commercial")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <div className="flex items-center gap-1 hover:text-blue-600">
              Commercial <ChevronDown size={16} />
            </div>

            <AnimatePresence>
              {openMenu === "commercial" && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={menuStyle}
                >
                  <h3 className="font-bold text-lg text-blue-700 mb-4">
                    Commercial Spaces
                  </h3>

                  <Link to="/search?commercial=office" className={menuItem}>
                    <Building2 className="text-blue-600" />
                    <div>
                      <p className="font-semibold">Office</p>
                      <p className="text-sm text-gray-500">Startup offices.</p>
                    </div>
                  </Link>

                  <Link to="/search?commercial=shop" className={menuItem}>
                    <Store className="text-pink-500" />
                    <div>
                      <p className="font-semibold">Shop</p>
                      <p className="text-sm text-gray-500">Retail spaces.</p>
                    </div>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </li>

          {/* MORE */}
          <li
            className="relative cursor-pointer"
            onMouseEnter={() => setOpenMenu("more")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <div className="flex items-center gap-1 hover:text-blue-600">
              More <ChevronDown size={16} />
            </div>

            <AnimatePresence>
              {openMenu === "more" && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={menuStyle}
                >
                  <h3 className="font-bold text-lg text-blue-700 mb-4">
                    More Options
                  </h3>

                  <Link to="/about" className={menuItem}>
                    <Info className="text-blue-600" />
                    <div>
                      <p className="font-semibold">About Us</p>
                      <p className="text-sm text-gray-500">
                        Learn about Stay Deal.
                      </p>
                    </div>
                  </Link>

                  <Link to="/contact" className={menuItem}>
                    <Phone className="text-pink-500" />
                    <div>
                      <p className="font-semibold">Contact</p>
                      <p className="text-sm text-gray-500">
                        Reach our support team.
                      </p>
                    </div>
                  </Link>

                  <Link to="/privacy" className={menuItem}>
                    <Shield className="text-cyan-500" />
                    <div>
                      <p className="font-semibold">Privacy Policy</p>
                      <p className="text-sm text-gray-500">
                        Safe & secure usage.
                      </p>
                    </div>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        </ul>

        {/* Right */}
        <div className="flex items-center gap-4">
          <Link
            to="/login"
            className="flex items-center gap-2 text-gray-700 hover:text-blue-600 font-medium"
          >
            <User size={18} />
            Login
          </Link>

          <Link
            to="/post-property"
            className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-5 py-2 rounded-full shadow-md hover:scale-105 transition"
          >
            Post Property Free
          </Link>
        </div>
      </div>
    </nav>
  );
} 