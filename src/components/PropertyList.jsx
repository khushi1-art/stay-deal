// src/components/PropertyList.jsx

import { useState } from "react";
import { motion } from "framer-motion";
import PropertyCard from "./PropertyCard";

export default function PropertyList() {
  const [visible, setVisible] = useState(8);

  const properties = [
    {
      image: "/house1.jpg",
      type: "FOR RENT",
      title: "2 BHK Apartment",
      city: "Bangalore",
      price: "25,000",
      ownerName: "Samir Verma",
      phone: "+91 9876543210",
      ownerImage: "/user1.jpg",
      responseTime: "1 day",
    },
    {
      image: "/house2.jpg",
      type: "FOR SALE",
      title: "Luxury Villa",
      city: "Delhi",
      price: "95,00,000",
      ownerName: "Priyansh Sharma",
      phone: "+91 9123456789",
      ownerImage: "/user2.jpg",
      responseTime: "2 hrs",
    },
    {
      image: "/house3.jpg",
      type: "FOR RENT",
      title: "3 BHK Flat",
      city: "Mumbai",
      price: "45,000",
      ownerName: "Rohit Jain",
      phone: "+91 9988776655",
      ownerImage: "/user3.jpg",
      responseTime: "30 mins",
    },
    {
      image: "/house4.jpg",
      type: "FOR SALE",
      title: "Modern House",
      city: "Noida",
      price: "1,20,00,000",
      ownerName: "Aman Gupta",
      phone: "+91 9090909090",
      ownerImage: "/user4.jpg",
      responseTime: "10 mins",
    },
    {
      image: "/house5.jpg",
      type: "FOR RENT",
      title: "1 BHK Studio",
      city: "Pune",
      price: "18,000",
      ownerName: "Neha Kapoor",
      phone: "+91 9898989898",
      ownerImage: "/user5.jpg",
      responseTime: "1 hr",
    },
    {
      image: "/house6.jpg",
      type: "FOR SALE",
      title: "Premium Penthouse",
      city: "Gurgaon",
      price: "2,50,00,000",
      ownerName: "Karan Mehta",
      phone: "+91 8787878787",
      ownerImage: "/user6.jpg",
      responseTime: "45 mins",
    },
    {
      image: "/house7.jpg",
      type: "FOR RENT",
      title: "2 BHK Builder Floor",
      city: "Lucknow",
      price: "22,000",
      ownerName: "Riya Singh",
      phone: "+91 7676767676",
      ownerImage: "/user7.jpg",
      responseTime: "20 mins",
    },
    {
      image: "/house8.jpg",
      type: "FOR SALE",
      title: "Farm House",
      city: "Jaipur",
      price: "1,75,00,000",
      ownerName: "Dev Sharma",
      phone: "+91 6565656565",
      ownerImage: "/user8.jpg",
      responseTime: "3 hrs",
    },
    {
      image: "/house9.jpg",
      type: "FOR RENT",
      title: "PG for Girls",
      city: "Chandigarh",
      price: "9,000",
      ownerName: "Anjali Verma",
      phone: "+91 5454545454",
      ownerImage: "/user9.jpg",
      responseTime: "15 mins",
    },
    {
      image: "/house10.jpg",
      type: "FOR SALE",
      title: "Duplex House",
      city: "Indore",
      price: "88,00,000",
      ownerName: "Harsh Jain",
      phone: "+91 4343434343",
      ownerImage: "/user10.jpg",
      responseTime: "1 hr",
    },
  ];

  return (
    <section className="relative px-6 md:px-10 py-16 bg-gradient-to-b from-black via-slate-950 to-black overflow-hidden">

      {/* Glow Effects */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-cyan-500/10 blur-[130px] rounded-full"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-blue-500/10 blur-[130px] rounded-full"></div>

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 text-center mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
          Featured Properties
        </h2>

        <p className="text-gray-400 mt-3 text-lg">
          Find verified homes, villas & apartments directly from owners
        </p>
      </motion.div>

      {/* Cards */}
      <div className="relative z-10 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {properties.slice(0, visible).map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <PropertyCard {...item} />
          </motion.div>
        ))}
      </div>

      {/* Load More */}
      {visible < properties.length && (
        <div className="relative z-10 flex justify-center mt-14">
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setVisible(visible + 4)}
            className="px-10 py-4 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 text-white font-bold tracking-wide shadow-[0_0_25px_rgba(0,255,255,0.35)] hover:shadow-[0_0_35px_rgba(0,255,255,0.55)] transition"
          >
            Load More Properties
          </motion.button>
        </div>
      )}
    </section>
  );
}