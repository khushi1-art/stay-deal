import { useState } from "react";
import { motion } from "framer-motion";
import { Upload, MapPin, CheckCircle2 } from "lucide-react";

export default function PostProperty() {
  const [step, setStep] = useState(1);
  const [images, setImages] = useState([]);

  const handleImages = (e) => {
    const files = Array.from(e.target.files);
    const previews = files.map((file) => URL.createObjectURL(file));
    setImages(previews);
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-black to-slate-900 p-6">

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-3"
      >

        {/* LEFT SIDE */}
        <div className="bg-gradient-to-b from-blue-700 to-indigo-900 text-white p-10">

          <h2 className="text-4xl font-bold mb-4">
            Post Your Property
          </h2>

          <p className="text-blue-100 mb-10">
            Reach thousands of buyers & tenants instantly.
          </p>

          {/* Step Tracker */}
          <div className="space-y-6">

            <div className={`flex gap-3 ${step >= 1 ? "opacity-100" : "opacity-40"}`}>
              <CheckCircle2 />
              <p>Trusted by Thousands</p>
            </div>

            <div className={`flex gap-3 ${step >= 2 ? "opacity-100" : "opacity-40"}`}>
              <CheckCircle2 />
              <p>Join owners who successfully rented & sold with us.</p>
            </div>

            <div className={`flex gap-3 ${step >= 3 ? "opacity-100" : "opacity-40"}`}>
              <CheckCircle2 />
              <p>Fast & Verified Leads</p>
            </div>

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="md:col-span-2 p-10">

          {/* STEP 1 */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h3 className="text-3xl font-bold mb-8">
                Basic Details
              </h3>

              <div className="grid md:grid-cols-2 gap-5">

                <input className="border p-4 rounded-xl" placeholder="Owner Name" />
                <input className="border p-4 rounded-xl" placeholder="Phone Number" />
                <input className="border p-4 rounded-xl" placeholder="Property Title" />
                <input className="border p-4 rounded-xl" placeholder="Price" />
                <select className="border p-4 rounded-xl">
                  <option>Select City</option>
                  <option>Delhi</option>
                  <option>Mumbai</option>
                  <option>Noida</option>
                  <option>Bangalore</option>
                </select>

                <select className="border p-4 rounded-xl">
                  <option>Property Type</option>
                  <option>Apartment</option>
                  <option>Villa</option>
                  <option>Shop</option>
                </select>

              </div>

              <button
                onClick={nextStep}
                className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-xl"
              >
                Next Step
              </button>
            </motion.div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h3 className="text-3xl font-bold mb-8">
                Upload Photos
              </h3>

              <label className="border-2 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center text-gray-500 cursor-pointer">
                <Upload size={40} />
                <p className="mt-3">Click to Upload Images</p>

                <input
                  type="file"
                  multiple
                  className="hidden"
                  onChange={handleImages}
                />
              </label>

              {/* Preview */}
              <div className="grid grid-cols-3 gap-4 mt-6">
                {images.map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    className="h-28 w-full object-cover rounded-xl"
                  />
                ))}
              </div>

              <div className="flex gap-4 mt-8">
                <button
                  onClick={prevStep}
                  className="border px-8 py-3 rounded-xl"
                >
                  Back
                </button>

                <button
                  onClick={nextStep}
                  className="bg-blue-600 text-white px-8 py-3 rounded-xl"
                >
                  Next Step
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h3 className="text-3xl font-bold mb-8">
                Property Location
              </h3>

              <input
                className="border p-4 rounded-xl w-full mb-6"
                placeholder="Enter Full Address"
              />

              {/* Fake Map UI */}
              <div className="h-72 bg-gray-200 rounded-2xl flex flex-col justify-center items-center text-gray-600">
                <MapPin size={40} />
                <p className="mt-2">Map Integration Area</p>
              </div>

              <div className="flex gap-4 mt-8">
                <button
                  onClick={prevStep}
                  className="border px-8 py-3 rounded-xl"
                >
                  Back
                </button>

                <button className="bg-green-600 text-white px-8 py-3 rounded-xl">
                  Submit Property
                </button>
              </div>
            </motion.div>
          )}

        </div>
      </motion.div>
    </div>
  );
}