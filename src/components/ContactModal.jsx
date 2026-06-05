// src/components/ContactModal.jsx
import { motion } from "framer-motion";

export default function ContactModal({
  close,
  ownerName,
  phone,
  image,
  responseTime,
}) {
  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex justify-center items-center px-4">

      {/* Popup Animation */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotateX: 40 }}
        animate={{ opacity: 1, scale: 1, rotateX: 0 }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-4xl rounded-3xl overflow-hidden border border-cyan-400/30 shadow-[0_0_40px_rgba(0,255,255,0.15)] bg-gradient-to-br from-slate-950 via-slate-900 to-black"
      >

        {/* Header */}
        <div className="flex justify-between items-center px-6 py-5 border-b border-gray-800">
          <h2 className="text-2xl font-bold text-white tracking-wide">
            Contact Owner
          </h2>

          <button
            onClick={close}
            className="text-white text-xl hover:text-cyan-400 transition"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="grid md:grid-cols-2">

          {/* LEFT SIDE */}
          <div className="p-6 border-r border-gray-800">

            <h3 className="text-cyan-400 font-semibold mb-4 text-lg">
              Send Inquiry
            </h3>

            <input
              className="w-full bg-slate-900 border border-gray-700 text-white p-3 rounded-xl mb-4 focus:border-cyan-400 outline-none"
              placeholder="Your Name"
            />

            <div className="flex gap-3 mb-4">
              <select className="bg-slate-900 border border-gray-700 text-white p-3 rounded-xl w-24">
                <option>+91</option>
              </select>

              <input
                className="bg-slate-900 border border-gray-700 text-white p-3 rounded-xl w-full focus:border-cyan-400 outline-none"
                placeholder="Phone Number"
              />
            </div>

            <textarea
              rows="5"
              defaultValue="Hi, I am interested in this property. Please contact me."
              className="w-full bg-slate-900 border border-gray-700 text-white p-3 rounded-xl mb-4 focus:border-cyan-400 outline-none"
            />

            <button className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:scale-105 transition duration-300 shadow-lg">
              Send Message
            </button>

          </div>

          {/* RIGHT SIDE */}
          <div className="p-6 bg-gradient-to-b from-slate-900 to-black">

            <h3 className="text-cyan-400 font-semibold text-lg mb-5">
              Property Owner
            </h3>

            <div className="flex items-center gap-4 mb-5">

              <img
                src={image}
                alt="Owner"
                className="w-16 h-16 rounded-full object-cover border-2 border-cyan-400 shadow-lg"
              />

              <div>
                <p className="text-white font-bold text-lg">
                  {ownerName}
                </p>

                <p className="text-sm text-gray-400">
                  Responds in {responseTime}
                </p>
              </div>

            </div>

            <div className="space-y-4 text-gray-300">

              <p className="text-lg">
                📞 {phone}
              </p>

              <p>
                🏠 Genuine owner listing with verified contact details.
              </p>

              <p className="text-sm text-gray-500 leading-6">
                Avoid any payment before site visit and document verification.
                Meet the owner personally before finalizing the deal.
              </p>

            </div>

          </div>
        </div>
      </motion.div>
    </div>
  );
}