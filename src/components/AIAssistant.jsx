import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, X } from "lucide-react";
import botImage from "../assets/bot.png";

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");

 const [messages, setMessages] = useState([
  {
    sender: "ai",
    text: "Hi 👋 I am Stay Deal AI. Tell me your property need.",
  },
]);

  const quickQuestions = [
    "Need home for rent",
    "Low budget property",
    "Best area for family",
    "Need urgent shifting",
    "Luxury villa options",
    "Property investment help",
  ];

  const getReply = (text) => {
    const msg = text.toLowerCase();

    if (msg.includes("rent"))
      return "Please tell me city + budget + BHK for rent homes.";

    if (msg.includes("budget"))
      return "Budget homes available in Ghaziabad, Greater Noida & Indirapuram.";

    if (msg.includes("family"))
      return "Best family areas: Noida Sector 76, Vaishali, Dwarka.";

    if (msg.includes("urgent"))
      return "Urgent shifting? I suggest ready-to-move furnished flats.";

    if (msg.includes("villa"))
      return "Luxury villas available in Gurgaon & Noida Extension.";

    if (msg.includes("investment"))
      return "Top investment zones: Noida Expressway, Gurgaon, Yamuna Expressway.";

    return "Please tell me city, budget and requirement.";
  };

  const sendMessage = (customText) => {
    const finalText = customText || input;

    if (!finalText.trim()) return;

    const userMsg = { sender: "user", text: finalText };
    const aiMsg = { sender: "ai", text: getReply(finalText) };

    setMessages((prev) => [...prev, userMsg, aiMsg]);
    setInput("");
  };

  return (
    <>
      {/* Floating Bot */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-50"
      >
        <img
          src={botImage}
          className="w-16 h-16 rounded-full border-4 border-cyan-400 shadow-[0_0_25px_rgba(0,255,255,0.9)]"
        />
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 80 }}
            className="fixed bottom-24 right-5 w-[320px] h-[470px] bg-slate-950 border border-cyan-400 rounded-3xl shadow-2xl z-50 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-3 flex justify-between items-center border-b border-gray-800">
              <h2 className="text-white font-bold">
                Stay Deal AI
              </h2>

              <button onClick={() => setOpen(false)}>
                <X className="text-white" size={18}/>
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3">

              {/* Quick Options */}
              <div className="flex flex-wrap gap-2">
                {quickQuestions.map((item, i) => (
                  <button
                    key={i}
                    onClick={() => sendMessage(item)}
                    className="text-xs px-3 py-2 rounded-full bg-cyan-500/10 border border-cyan-400 text-cyan-300 hover:bg-cyan-500 hover:text-white transition"
                  >
                    {item}
                  </button>
                ))}
              </div>

              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`text-sm px-4 py-2 rounded-2xl max-w-[85%] ${
                    msg.sender === "user"
                      ? "ml-auto bg-cyan-500 text-white"
                      : "bg-gray-800 text-gray-200"
                  }`}
                >
                  {msg.text}
                </div>
              ))}

            </div>

            {/* Input */}
            <div className="p-3 border-t border-gray-800 flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask query..."
                className="flex-1 bg-black text-white px-3 rounded-xl text-sm outline-none"
              />

              <button
                onClick={() => sendMessage()}
                className="bg-cyan-500 p-2 rounded-xl"
              >
                <Send className="text-white" size={16}/>
              </button>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}