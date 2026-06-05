import { useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  MapPin,
  Sparkles,
  Heart,
  BedDouble,
  Bath,
  Car,
  ShieldCheck,
  PhoneCall,
  BadgeCheck,
  Building2,
} from "lucide-react";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function SearchProperty() {
  const [city, setCity] = useState("");
  const [budget, setBudget] = useState("");
  const [bhk, setBhk] = useState("");

  const properties = [
    {
      id: 1,
      image: "/house1.jpg",
      title: "Luxury 2 BHK Apartment",
      city: "Noida",
      price: "₹28,000 / month",
      area: "1200 Sq.ft",
      ai: "Best for family near metro",
    },
    {
      id: 2,
      image: "/house2.jpg",
      title: "Modern Villa",
      city: "Delhi",
      price: "₹1.2 Cr",
      area: "2800 Sq.ft",
      ai: "Premium choice with parking",
    },
    {
      id: 3,
      image: "/house3.jpg",
      title: "Affordable 1 BHK Flat",
      city: "Ghaziabad",
      price: "₹14,000 / month",
      area: "700 Sq.ft",
      ai: "Budget friendly top pick",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-950 to-black px-6 py-8">

      {/* HERO SEARCH PANEL */}
      <motion.div
        initial={{ opacity: 0, y: -40, rotateX: 15 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 1 }}
        className="max-w-6xl mx-auto rounded-3xl p-[2px] bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 shadow-2xl"
      >
        <div className="bg-slate-950 rounded-3xl p-8">

          <h1 className="text-5xl font-bold text-center text-white">
            Find Your Dream Home
          </h1>

          <p className="text-center text-gray-400 mt-3 mb-8 text-lg">
            AI Powered Search | Verified Listings | Instant Owner Contact
          </p>

          <div className="grid md:grid-cols-4 gap-4">

            <input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter City"
              className="bg-black border border-gray-700 text-white p-4 rounded-xl"
            />

            <select
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="bg-black border border-gray-700 text-white p-4 rounded-xl"
            >
              <option>Budget Range</option>
              <option>₹1k - ₹5k</option>
              <option>₹5k - ₹10k</option>
              <option>₹10k - ₹20k</option>
              <option>₹20k - ₹30k</option>
              <option>₹30k - ₹50k</option>
              <option>Unlimited</option>
            </select>
            <select className="bg-black border border-gray-700 text-white p-4 rounded-xl"
            >
  <option value="">Select State</option>

  <option>Andhra Pradesh</option>
  <option>Arunachal Pradesh</option>
  <option>Assam</option>
  <option>Bihar</option>
  <option>Chhattisgarh</option>
  <option>Goa</option>
  <option>Gujarat</option>
  <option>Haryana</option>
  <option>Himachal Pradesh</option>
  <option>Jharkhand</option>
  <option>Karnataka</option>
  <option>Kerala</option>
  <option>Madhya Pradesh</option>
  <option>Maharashtra</option>
  <option>Manipur</option>
  <option>Meghalaya</option>
  <option>Mizoram</option>
  <option>Nagaland</option>
  <option>Odisha</option>
  <option>Punjab</option>
  <option>Rajasthan</option>
  <option>Sikkim</option>
  <option>Tamil Nadu</option>
  <option>Telangana</option>
  <option>Tripura</option>
  <option>Uttar Pradesh</option>
  <option>Uttarakhand</option>
  <option>West Bengal</option>

  <option>Andaman and Nicobar Islands</option>
  <option>Chandigarh</option>
  <option>Dadra and Nagar Haveli and Daman and Diu</option>
  <option>Delhi</option>
  <option>Jammu and Kashmir</option>
  <option>Ladakh</option>
  <option>Lakshadweep</option>
  <option>Puducherry</option>
</select>

            <select
              value={bhk}
              onChange={(e) => setBhk(e.target.value)}
              className="bg-black border border-gray-700 text-white p-4 rounded-xl"
            >
              <option>BHK Choice</option>
              <option>1 BHK</option>
              <option>2 BHK</option>
              <option>3 BHK</option>
              <option>4+ BHK</option>
            </select>

            <motion.button
              whileHover={{ scale: 1.05, rotate: 2 }}
              whileTap={{ scale: 0.95, rotate: -2 }}
              className="bg-gradient-to-r from-cyan-400 to-blue-600 text-white rounded-xl font-semibold flex justify-center items-center gap-2"
            >
              <Search size={18} />
              Search Now
            </motion.button>

          </div>

          {/* AI Suggestion */}
          <div className="mt-6 bg-cyan-500/10 border border-cyan-400 rounded-2xl p-4 flex gap-3">
            <Sparkles className="text-cyan-400 mt-1" />
            <p className="text-gray-200">
              AI Suggestion: Best family homes under ₹30k in Noida Sector 76.
            </p>
          </div>

        </div>
      </motion.div>

      {/* WEBSITE DETAILS SECTION */}
      <div className="max-w-6xl mx-auto mt-8 grid md:grid-cols-4 gap-5">

        {[
          {
            icon: ShieldCheck,
            title: "Verified Listings",
            text: "Only trusted & quality properties.",
          },
          {
            icon: PhoneCall,
            title: "Direct Owner Contact",
            text: "No broker charges & fast response.",
          },
          {
            icon: BadgeCheck,
            title: "AI Smart Matching",
            text: "Homes based on your needs.",
          },
          {
            icon: Building2,
            title: "Thousands of Homes",
            text: "Flats, Villas, Rooms & Commercial.",
          },
        ].map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={index}
              whileHover={{ y: -8, scale: 1.03 }}
              className="rounded-3xl p-[2px] bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500"
            >
              <div className="bg-slate-950 rounded-3xl p-6 h-full text-center">
                <Icon className="mx-auto text-cyan-400 mb-3" size={32} />
                <h3 className="text-white font-bold text-lg">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm mt-2">
                  {item.text}
                </p>
              </div>
            </motion.div>
          );
        })}

      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto mt-10 grid lg:grid-cols-12 gap-8">

        {/* LEFT PROPERTY CARDS */}
        <div className="lg:col-span-7 space-y-8">

          {properties.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -8 }}
              className="rounded-3xl p-[2px] bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500"
            >
              <div className="bg-slate-950 rounded-3xl overflow-hidden grid md:grid-cols-3">

                <img
                  src={item.image}
                  className="h-full w-full object-cover md:h-64"
                />

                <div className="md:col-span-2 p-6">

                  <div className="flex justify-between">
                    <h3 className="text-2xl font-bold text-white">
                      {item.title}
                    </h3>

                    <Heart className="text-gray-400 hover:text-red-500 cursor-pointer" />
                  </div>

                  <p className="text-gray-400 flex gap-2 mt-2">
                    <MapPin size={16} />
                    {item.city}
                  </p>

                  <p className="text-cyan-400 text-xl font-bold mt-4">
                    {item.price}
                  </p>

                  <p className="text-gray-500">{item.area}</p>

                  <div className="flex gap-6 mt-5 text-gray-300">
                    <span className="flex gap-1"><BedDouble size={18}/>2</span>
                    <span className="flex gap-1"><Bath size={18}/>2</span>
                    <span className="flex gap-1"><Car size={18}/>Yes</span>
                  </div>

                  <div className="mt-5 bg-green-500/10 text-green-400 px-4 py-2 rounded-xl text-sm">
                    🤖 AI Match: {item.ai}
                  </div>

                  <button className="mt-5 bg-gradient-to-r from-cyan-400 to-blue-600 text-white px-5 py-2 rounded-xl">
                    View Details
                  </button>

                </div>
              </div>
            </motion.div>
          ))}

        </div>

        {/* RIGHT SIDE MAP */}
        <div className="lg:col-span-5">

          <div className="sticky top-6 rounded-3xl p-[2px] bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 h-[620px]">

            <div className="bg-slate-950 rounded-3xl h-full p-4">

              <h3 className="text-white text-2xl font-bold mb-4">
                Live Property Map
              </h3>

              <div className="rounded-2xl overflow-hidden h-[540px]">

                <MapContainer
                  center={[28.6139, 77.2090]}
                  zoom={11}
                  scrollWheelZoom={true}
                  className="h-full w-full"
                >
                  <TileLayer
                    attribution="&copy; OpenStreetMap"
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />

                  <Marker position={[28.6139, 77.2090]}>
                    <Popup>Delhi Property</Popup>
                  </Marker>

                  <Marker position={[28.5355, 77.391]}>
                    <Popup>Noida Flats</Popup>
                  </Marker>

                </MapContainer>

              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}