import React from "react";
import { Link } from "react-router-dom";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 py-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* About Section */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold text-white">Star-Estate</h2>
          <p className="text-sm text-gray-400 mt-3 leading-relaxed">
            Discover your dream home with Star-Estate. We provide the best real estate 
            opportunities for buying and renting properties.
          </p>
        </div>

        {/* Navigation Links */}
        <div className="text-center">
          <h2 className="text-xl font-semibold text-white">Quick Links</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {["Home", "Search Properties", "Contact Us", "About Us"].map((item, index) => (
              <li key={index}>
                <Link 
                  to={item === "Home" ? "/" : `/${item.toLowerCase().replace(" ", "")}`} 
                  className="hover:text-white transition duration-300"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Social Media */}
        <div className="text-center md:text-right">
          <h2 className="text-xl font-semibold text-white">Follow Us</h2>
          <div className="flex justify-center md:justify-end gap-4 mt-3">
            {[FaFacebook, FaTwitter, FaInstagram, FaLinkedin].map((Icon, index) => (
              <a key={index} href="#" className="text-gray-400 hover:text-white transition duration-300">
                <Icon size={22} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center text-sm text-gray-500 mt-8 border-t border-gray-700 pt-4">
        © {new Date().getFullYear()} Star-Estate. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
