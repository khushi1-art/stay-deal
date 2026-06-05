// src/App.jsx

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import PostProperty from "./pages/PostProperty";
import SearchProperty from "./pages/SearchProperty";
import About from "./pages/About";
import ContactUsPage from "./pages/Contactus";
import Privacy from "./pages/Privacy";
import AIAssistant from "./components/AIAssistant";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Main Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/post-property" element={<PostProperty />} />
        <Route path="/search" element={<SearchProperty />} />

        {/* Extra Pages */}
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<ContactUsPage />} />
        <Route path="/privacy" element={<Privacy />} />
      </Routes>

      {/* AI Assistant */}
      <AIAssistant />
    </BrowserRouter>
  );
}