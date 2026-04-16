import React from "react";
import { MessageCircle } from "lucide-react";

export const FloatingWhatsApp = () => (
  <a
    href="https://wa.me/27603744873?text=Hi%20Admire%20Plumbing%2C%20I%20need%20help%20with%20a%20plumbing%20issue."
    target="_blank"
    rel="noreferrer"
    className="fixed bottom-6 right-6 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center group"
    aria-label="WhatsApp Us">
    <div className="absolute right-full mr-4 bg-white text-primary px-4 py-2 rounded-xl shadow-xl text-sm font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block">
      Need Help? WhatsApp Us
    </div>
    <MessageCircle size={32} fill="white" className="text-[#25D366]" />
  </a>
);
