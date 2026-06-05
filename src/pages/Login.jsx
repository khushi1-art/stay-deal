// src/pages/Login.jsx

import { useState } from "react";
import { motion } from "framer-motion";

export default function Login() {
  const [isSignup, setIsSignup] = useState(false);
  const [image, setImage] = useState(null);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  const inputStyle =
    "bg-gray-900 text-white border border-gray-700 p-3 rounded-xl w-full focus:ring-2 focus:ring-cyan-400 outline-none";

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-900 flex justify-center items-center p-6 overflow-hidden">

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, rotateY: 180, scale: 0.7 }}
        animate={{ opacity: 1, rotateY: 0, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative w-full max-w-xl rounded-3xl p-[2px] bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 shadow-[0_0_35px_rgba(168,85,247,0.7)]"
      >

        {/* Inner Card */}
        <div className="bg-black/90 backdrop-blur-xl rounded-3xl p-8">

          {/* Heading */}
          <h2 className="text-4xl font-bold text-center text-white mb-6 tracking-wide">
            {isSignup ? "Create Account" : "Welcome Back"}
          </h2>

          {/* SIGNUP FORM */}
          {isSignup ? (
            <>
              {/* Photo Upload */}
              <div className="flex justify-center mb-6">
                <label className="cursor-pointer">
                  <input
                    type="file"
                    className="hidden"
                    onChange={handleImage}
                  />

                  {image ? (
                    <img
                      src={image}
                      className="w-28 h-28 rounded-full object-cover border-4 border-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.8)]"
                    />
                  ) : (
                    <div className="w-28 h-28 rounded-full border-4 border-dashed border-cyan-400 bg-gray-900 flex items-center justify-center text-5xl text-white shadow-[0_0_20px_rgba(34,211,238,0.8)]">
                      👤
                    </div>
                  )}
                </label>
              </div>

              {/* Signup Inputs */}
              <div className="grid grid-cols-2 gap-4">

                <input className={inputStyle} placeholder="Full Name" />
                <input className={inputStyle} placeholder="Phone Number" />
                <input className={inputStyle} placeholder="City" />
                <input className={inputStyle} placeholder="State" />
                <input className={`${inputStyle} col-span-2`} placeholder="Address" />
                <input className={`${inputStyle} col-span-2`} placeholder="Pincode" />
                <input className={`${inputStyle} col-span-2`} placeholder="Email" />
                <input
                  type="password"
                  className={`${inputStyle} col-span-2`}
                  placeholder="Password"
                />

              </div>

              {/* Checkbox */}
              <div className="flex gap-2 mt-4 items-start">
                <input type="checkbox" className="mt-1 accent-cyan-400" />
                <p className="text-sm text-gray-300">
                  I confirm all above details are true and valid.
                </p>
              </div>

              {/* Signup Button */}
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="mt-6 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 text-white w-full py-3 rounded-xl font-semibold"
              >
                Create Account
              </motion.button>

              <p className="text-center text-gray-400 mt-4">
                Already have account?
                <span
                  onClick={() => setIsSignup(false)}
                  className="text-cyan-400 ml-2 cursor-pointer hover:underline"
                >
                  Login
                </span>
              </p>
            </>
          ) : (
            <>
              {/* LOGIN FORM */}
              <div className="space-y-4">

                <input
                  className={inputStyle}
                  placeholder="Email or Phone Number"
                />

                <input
                  type="password"
                  className={inputStyle}
                  placeholder="Password"
                />

                <div className="text-right text-sm text-cyan-400 cursor-pointer hover:underline">
                  Forgot Password?
                </div>

                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 text-white w-full py-3 rounded-xl font-semibold"
                >
                  Login
                </motion.button>

                <p className="text-center text-gray-400">
                  New user?
                  <span
                    onClick={() => setIsSignup(true)}
                    className="text-cyan-400 ml-2 cursor-pointer hover:underline"
                  >
                    Create Account
                  </span>
                </p>

              </div>
            </>
          )}

        </div>
      </motion.div>
    </div>
  );
}