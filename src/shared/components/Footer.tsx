import React from "react";
import { Link } from "react-router-dom";
import { Phone, MessageCircle, Droplets } from "lucide-react";

export const Footer = () => (
  <footer className="bg-primary text-white pt-20 pb-10">
    <div className="container-custom grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="col-span-1 md:col-span-2">
        <div className="flex items-center gap-2 mb-6">
          <Droplets className="text-accent w-8 h-8" />
          <span className="text-2xl font-display font-bold">
            ADMIRE PLUMBING
          </span>
        </div>
        <p className="text-gray-400 max-w-sm mb-8 leading-relaxed">
          Professional plumbing services in Johannesburg. Available 24/7 for all
          your emergency and maintenance needs. Reliable, fast, and affordable.
        </p>
      </div>
      <div>
        <h4 className="font-display font-bold text-lg mb-6">Quick Links</h4>
        <ul className="space-y-4 text-gray-400">
          <li>
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
          </li>
          <li>
            <Link to="/services" className="hover:text-white transition-colors">
              Services
            </Link>
          </li>
          <li>
            <Link to="/gallery" className="hover:text-white transition-colors">
              Gallery
            </Link>
          </li>
          <li>
            <Link to="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
          </li>
        </ul>
      </div>
      <div>
        <h4 className="font-display font-bold text-lg mb-6">Contact Info</h4>
        <ul className="space-y-4 text-gray-400">
          <li className="flex items-start gap-3">
            <Phone size={18} className="text-accent mt-1 shrink-0" />
            <span>060 374 4873</span>
          </li>
          <li className="flex items-start gap-3">
            <MessageCircle size={18} className="text-accent mt-1 shrink-0" />
            <span>WhatsApp Available</span>
          </li>
          <li className="flex items-start gap-3">
            <div className="mt-1 shrink-0">📍</div>
            <span>40 Berea Rd, Johannesburg</span>
          </li>
        </ul>
      </div>
    </div>
    <div className="container-custom mt-20 pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
      <p>© {new Date().getFullYear()} Admire Plumbing. All rights reserved.</p>
    </div>
  </footer>
);
