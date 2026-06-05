import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';

export default function ContactUsPage(){
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-black to-slate-900 text-white p-6 md:p-12">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 items-stretch">
        <motion.div initial={{opacity:0,x:-30}} animate={{opacity:1,x:0}} className="rounded-3xl border border-cyan-400/20 bg-white/5 backdrop-blur-xl p-8 shadow-2xl">
          <p className="text-cyan-400 font-semibold tracking-widest uppercase">Stay Deal</p>
          <h1 className="text-5xl font-black mt-3">Contact Us</h1>
          <p className="text-gray-300 mt-4">Need help finding your perfect property? Our team is ready to assist you.</p>
          <div className="space-y-5 mt-8">
            <div className="flex gap-4"><Phone className="text-cyan-400"/><div><p className="font-semibold">Phone</p><p className="text-gray-300">+91 98765 43210</p></div></div>
            <div className="flex gap-4"><Mail className="text-pink-400"/><div><p className="font-semibold">Email</p><p className="text-gray-300">support@staydeal.in</p></div></div>
            <div className="flex gap-4"><MapPin className="text-blue-400"/><div><p className="font-semibold">Office</p><p className="text-gray-300">Sector 62, Noida, Uttar Pradesh</p></div></div>
            <div className="flex gap-4"><Clock className="text-purple-400"/><div><p className="font-semibold">Hours</p><p className="text-gray-300">Mon - Sat: 9 AM - 7 PM</p></div></div>
          </div>
          <div className="mt-8 rounded-3xl overflow-hidden border border-white/10 shadow-xl h-72">
            <iframe title="map" className="w-full h-full" loading="lazy" src="https://www.google.com/maps?q=Noida%20Sector%2062&output=embed"></iframe>
          </div>
        </motion.div>

        <motion.div initial={{opacity:0,x:30}} animate={{opacity:1,x:0}} className="rounded-3xl border border-pink-400/20 bg-white/5 backdrop-blur-xl p-8 shadow-2xl">
          <h2 className="text-3xl font-bold">Send a Message</h2>
          <div className="grid md:grid-cols-2 gap-4 mt-6">
            <input className="bg-black/40 border border-white/10 rounded-2xl p-4 outline-none focus:border-cyan-400" placeholder="Full Name" />
            <input className="bg-black/40 border border-white/10 rounded-2xl p-4 outline-none focus:border-cyan-400" placeholder="Phone Number" />
            <input className="md:col-span-2 bg-black/40 border border-white/10 rounded-2xl p-4 outline-none focus:border-cyan-400" placeholder="Email Address" />
            <input className="md:col-span-2 bg-black/40 border border-white/10 rounded-2xl p-4 outline-none focus:border-cyan-400" placeholder="Subject" />
            <textarea rows="6" className="md:col-span-2 bg-black/40 border border-white/10 rounded-2xl p-4 outline-none focus:border-cyan-400" placeholder="Write your message..."></textarea>
          </div>
          <button className="mt-6 w-full rounded-2xl py-4 font-bold bg-gradient-to-r from-cyan-400 to-blue-600 text-black shadow-[0_0_30px_rgba(34,211,238,0.45)] hover:scale-[1.02] transition flex items-center justify-center gap-2">
            <Send size={18}/> Send Message
          </button>
          <p className="text-sm text-gray-400 mt-4">We usually reply within 30 minutes.</p>
        </motion.div>
      </div>
    </div>
  )
}
