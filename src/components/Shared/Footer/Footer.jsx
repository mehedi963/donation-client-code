import { Facebook, Twitter, Youtube, Instagram, Mail, Phone, MapPin, Heart, Linkedin } from "lucide-react";
import { useContext } from "react";
import { ThemeContext } from "../../../context/ThemeContext";

const Footer = () => {
  const { theme } = useContext(ThemeContext);

  const bgGradient = theme === "dark"
    ? "bg-gradient-to-r from-gray-900 to-black"
    : "bg-gradient-to-r from-red-700 to-red-600";

  const textColor = theme === "dark" ? "text-gray-200" : "text-white";
  const hoverBg = theme === "dark" ? "hover:bg-white/10" : "hover:bg-white/20";

  return (
    <footer className={`${bgGradient}  transition-colors duration-500`}>
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        
        {/* Brand Section */}
        <div>
          <h2 className={`text-3xl font-bold tracking-wide flex items-center gap-2 ${textColor}`}>
            <Heart className="text-white" /> Blood Donation
          </h2>
          <p className={`mt-3 text-sm leading-relaxed ${textColor}`}>
            Blood donate is a platform that connects voluntary blood donors 
            with people in urgent need. Save lives, one drop at a time. ❤️
          </p>
          <div className="flex gap-4 mt-5">
            <a href="https://www.facebook.com/share/178skjPVpZ/" className={`p-2 rounded-full transition ${hoverBg}`}>
              <Facebook size={18} className={textColor} />
            </a>
            <a href="https://www.linkedin.com/in/mehedi735/" className={`p-2 rounded-full transition ${hoverBg}`}>
              <Linkedin size={18} className={textColor} />
            </a>
            <a href="#" className={`p-2 rounded-full transition ${hoverBg}`}>
              <Instagram size={18} className={textColor} />
            </a>
            <a href="#" className={`p-2 rounded-full transition ${hoverBg}`}>
              <Youtube size={18} className={textColor} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="md:flex flex-col items-center">
          <h3 className={`text-xl font-semibold mb-4 ${textColor}`}>Quick Links</h3>
          <ul className="space-y-3">
            <li><a href="/" className={`hover:underline ${textColor}`}>🏠 Home</a></li>
            <li><a href="/about" className={`hover:underline ${textColor}`}>ℹ️ About Us</a></li>
            <li><a href="/blogs" className={`hover:underline ${textColor}`}>🩸 Blogs</a></li>
            <li><a href="/funding" className={`hover:underline ${textColor}`}>💰 Funding</a></li>
          </ul>
        </div>

        {/* Information */}
        <div>
          <h3 className={`text-xl font-semibold mb-4 ${textColor}`}>Information</h3>
          <ul className="space-y-3">
            <li className="flex items-center gap-2"><Mail size={18}/> <span className={textColor}>support@blooddonate.org</span></li>
            <li className="flex items-center gap-2"><Phone size={18}/> <span className={textColor}>+880 1234-567890</span></li>
            <li className="flex items-center gap-2"><MapPin size={18}/> <span className={textColor}>Dhaka, Bangladesh</span></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className={`border-t text-center py-5 text-sm transition-colors duration-500 ${theme === "dark" ? "border-white/20 text-gray-200" : "border-white/20 text-white"}`}>
        © {new Date().getFullYear()} Blood Donate — All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
