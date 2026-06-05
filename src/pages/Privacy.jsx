// src/pages/Privacy.jsx

import { motion } from "framer-motion";
import {
  Shield,
  Lock,
  Eye,
  Database,
  Mail,
  Phone,
  CheckCircle,
} from "lucide-react";

export default function Privacy() {
  const cardStyle =
    "rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 shadow-2xl";

  const sectionTitle =
    "text-2xl md:text-3xl font-bold text-white mb-4 flex items-center gap-3";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-black to-slate-900 text-white px-6 md:px-12 py-12">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto text-center mb-12"
      >
        <p className="text-cyan-400 font-semibold tracking-widest uppercase">
          Stay Deal
        </p>

        <h1 className="text-5xl md:text-6xl font-black mt-3 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
          Privacy Policy
        </h1>

        <p className="text-gray-400 mt-4 text-lg">
          Last Updated: April 2026
        </p>

        <p className="max-w-3xl mx-auto mt-5 text-gray-300 text-lg">
          Your privacy is important to us. This Privacy Policy explains how we
          collect, use, protect, and manage your personal information when you
          use Stay Deal.
        </p>
      </motion.div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto grid gap-8">

        {/* Section 1 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className={cardStyle}
        >
          <h2 className={sectionTitle}>
            <Database className="text-cyan-400" />
            Information We Collect
          </h2>

          <div className="grid md:grid-cols-2 gap-6 text-gray-300">
            <div>
              <h3 className="font-bold text-white mb-3">Personal Info</h3>
              <ul className="space-y-2">
                <li>• Full Name</li>
                <li>• Email Address</li>
                <li>• Phone Number</li>
                <li>• City / State</li>
                <li>• Property Details</li>
                <li>• Profile Photos</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-white mb-3">Technical Info</h3>
              <ul className="space-y-2">
                <li>• IP Address</li>
                <li>• Browser Type</li>
                <li>• Device Information</li>
                <li>• Cookies & Usage Data</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Section 2 */}
        <div className={cardStyle}>
          <h2 className={sectionTitle}>
            <Eye className="text-pink-400" />
            How We Use Your Information
          </h2>

          <div className="grid md:grid-cols-2 gap-4 text-gray-300">
            <p>• Create and manage your account</p>
            <p>• Promote your property listing</p>
            <p>• Connect buyers and owners</p>
            <p>• Improve website performance</p>
            <p>• Customer support</p>
            <p>• Prevent fraud and misuse</p>
          </div>
        </div>

        {/* Section 3 */}
        <div className={cardStyle}>
          <h2 className={sectionTitle}>
            <Lock className="text-blue-400" />
            Data Security
          </h2>

          <p className="text-gray-300 leading-8">
            We use secure systems and reasonable protection methods to keep your
            information safe from unauthorized access, misuse, or data loss.
            However, no online platform can guarantee 100% security.
          </p>
        </div>

        {/* Section 4 */}
        <div className={cardStyle}>
          <h2 className={sectionTitle}>
            <Shield className="text-purple-400" />
            Sharing of Information
          </h2>

          <p className="text-gray-300 leading-8">
            We do <span className="text-cyan-400 font-semibold">not sell</span>{" "}
            your personal data. We only share information when legally required,
            fraud prevention is needed, or to provide essential services.
          </p>
        </div>

        {/* Section 5 */}
        <div className={cardStyle}>
          <h2 className={sectionTitle}>
            <CheckCircle className="text-green-400" />
            Your Rights
          </h2>

          <div className="grid md:grid-cols-2 gap-4 text-gray-300">
            <p>• Request your data</p>
            <p>• Correct information</p>
            <p>• Delete account</p>
            <p>• Remove property listings</p>
          </div>
        </div>

        {/* Contact */}
        <div className={cardStyle}>
          <h2 className={sectionTitle}>
            <Mail className="text-cyan-400" />
            Contact Us
          </h2>

          <div className="space-y-3 text-gray-300">
            <p className="flex items-center gap-3">
              <Mail size={18} className="text-pink-400" />
              support@staydeal.in
            </p>

            <p className="flex items-center gap-3">
              <Phone size={18} className="text-blue-400" />
              +91 98765 43210
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center py-10">
          <h3 className="text-2xl font-bold text-cyan-400">
            Stay Deal Promise
          </h3>

          <p className="text-gray-400 mt-3">
            We respect your privacy and are committed to keeping your data safe.
          </p>

          <p className="mt-4 text-white font-semibold">
            Stay Deal – Find Your Perfect Property Directly.
          </p>
        </div>
      </div>
    </div>
  );
}