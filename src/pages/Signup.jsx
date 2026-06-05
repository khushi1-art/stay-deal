// src/pages/Signup.jsx
export default function Signup() {
  return (
    <div className="min-h-screen bg-[url('/bg.jpg')] bg-cover bg-center flex items-center justify-center">

      <div className="bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-xl w-full max-w-md">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-center text-blue-600 mb-2">
          Stay Deal
        </h1>

        <h2 className="text-xl font-semibold text-center mb-6">
          Sign Up
        </h2>

        {/* Inputs */}
        <input
          className="w-full border p-3 rounded-lg mb-3"
          placeholder="Full Name"
        />

        <div className="flex gap-2 mb-3">
          <select className="border p-3 rounded-lg w-24">
            <option>+91</option>
          </select>
          <input
            className="border p-3 rounded-lg w-full"
            placeholder="Phone Number"
          />
        </div>

        <input
          className="w-full border p-3 rounded-lg mb-3"
          placeholder="Address"
        />

        <input
          className="w-full border p-3 rounded-lg mb-3"
          placeholder="Email"
        />

        <input
          type="password"
          className="w-full border p-3 rounded-lg mb-3"
          placeholder="Create Password"
        />

        {/* Checkbox */}
        <div className="flex items-center gap-2 text-sm mb-4">
          <input type="checkbox" />
          <p>
            I agree to{" "}
            <span className="text-blue-600">Terms & Conditions</span>
          </p>
        </div>

        {/* Button */}
        <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold">
          Sign Up
        </button>

        {/* Social */}
        <div className="mt-4 flex gap-2">
          <button className="w-full border py-2 rounded-lg">
            Facebook
          </button>
          <button className="w-full border py-2 rounded-lg">
            Google
          </button>
        </div>

        <p className="text-center text-sm mt-4">
          Already have an account?{" "}
          <span className="text-blue-600 cursor-pointer">Login</span>
        </p>
      </div>
    </div>
  );
}