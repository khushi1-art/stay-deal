import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import ContactModal from "./ContactModal";

export default function PropertyCard(props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="bg-white rounded-2xl shadow-md overflow-hidden"
      >
        <img
          src={props.image}
          className="h-48 w-full object-cover"
        />

        <div className="p-5">
          <p className="text-green-600 text-sm">
            {props.type}
          </p>

          <h2 className="font-semibold text-lg">
            {props.title}
          </h2>

          <p className="text-green-500">
            {props.city}
          </p>

          <p className="font-bold text-xl mt-2">
            ₹{props.price}
          </p>

          <button
            onClick={() => setOpen(true)}
            className="mt-4 w-full flex items-center justify-center gap-2 border py-2 rounded-lg hover:bg-pink-600 hover:text-black transition"
          >
            <Phone size={16}/>
            Contact Owner
          </button>
        </div>
      </motion.div>

      {open && (
        <ContactModal
          close={() => setOpen(false)}
          ownerName={props.ownerName}
          phone={props.phone}
          image={props.ownerImage}
          responseTime={props.responseTime}
        />
      )}
    </>
  );
}