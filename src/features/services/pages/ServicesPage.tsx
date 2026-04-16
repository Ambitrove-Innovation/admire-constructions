import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Droplets,
  Wrench,
  Flame,
  Home as HomeIcon,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  X,
} from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export const ServicesPage = () => {
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleWhatsAppClick = () => {
    setShowConfirmation(true);
    setTimeout(() => setShowConfirmation(false), 5000);
  };

  const serviceCategories = [
    {
      title: "Drain Services",
      description:
        "Expert clearing and maintenance for all types of drainage systems. We use state-of-the-art equipment to identify and resolve blockages quickly, preventing long-term damage and unpleasant odors.",
      icon: <Droplets className="w-10 h-10" />,
      items: [
        "Unblocking blocked drains",
        "Drain maintenance & cleaning",
        "CCTV drain inspections",
        "Root removal from pipes",
      ],
      image: "/images/drain_fixing_image.webp",
    },
    {
      title: "Repairs",
      description:
        "Quick and reliable repair services for all your household plumbing fixtures. Whether it's a dripping tap or a major leak, our team restores your system to perfect working order.",
      icon: <Wrench className="w-10 h-10" />,
      items: [
        "Burst pipe repairs",
        "Toilet repairs & replacements",
        "Leak detection & fixing",
        "Tap repairs & installations",
      ],
      image: "/images/bathroom_basin.jpg",
    },
    {
      title: "Installations",
      description:
        "Professional setup of plumbing infrastructure and appliances. We ensure every installation meets local safety standards and operates at peak efficiency from day one.",
      icon: <Flame className="w-10 h-10" />,
      items: [
        "Electric geyser installation",
        "Solar geyser systems",
        "Washing machine installation",
        "Dishwasher setup",
      ],
      image: "/images/geyser_installation.webp",
    },
    {
      title: "Roofing & Maintenance",
      description:
        "Protecting your property from water ingress and structural damage. Our maintenance programs are designed to identify potential issues before they become expensive repairs.",
      icon: <HomeIcon className="w-10 h-10" />,
      items: [
        "Leaking roof repairs",
        "Gutter cleaning & repair",
        "Waterproofing solutions",
        "General plumbing maintenance",
      ],
      image: "/images/admire_design.jpg",
    },
  ];

  return (
    <main className="pt-32 pb-20">
      <div className="container-custom">
        <motion.div {...fadeInUp} className="max-w-3xl mb-20">
          <h1 className="text-5xl md:text-7xl mb-8">Our Services</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            From emergency repairs to large-scale installations, Admire Plumbing
            provides comprehensive solutions for residential and commercial
            properties in Johannesburg.
          </p>
        </motion.div>

        <div className="space-y-32">
          {serviceCategories.map((category, index) => (
            <motion.div
              key={index}
              {...fadeInUp}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <div className="bg-accent/10 text-accent p-4 rounded-2xl inline-block mb-6">
                  {category.icon}
                </div>
                <h2 className="text-3xl md:text-4xl mb-6">{category.title}</h2>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  {category.description}
                </p>
                <div className="space-y-4 mb-10">
                  <h4 className="font-bold text-primary text-sm uppercase tracking-wider mb-2">
                    What we offer:
                  </h4>
                  {category.items.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 text-lg text-gray-600">
                      <CheckCircle2
                        className="text-accent shrink-0"
                        size={20}
                      />
                      {item}
                    </div>
                  ))}
                </div>
                <a
                  href="https://wa.me/27603744873?text=Hi%20Admire%20Plumbing%2C%20I%20need%20help%20with%20a%20plumbing%20issue."
                  target="_blank"
                  rel="noreferrer"
                  onClick={handleWhatsAppClick}
                  className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-primary/90 transition-all">
                  Request Service <ArrowRight size={20} />
                </a>
              </div>
              <div
                className={`rounded-3xl overflow-hidden shadow-2xl ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full aspect-video lg:aspect-square object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {showConfirmation && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-md">
            <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-6 flex items-start gap-4 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-accent" />
              <div className="bg-accent/10 p-3 rounded-xl text-accent">
                <MessageCircle size={24} />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-primary mb-1">Request Sent!</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Thank you for reaching out. Admire Plumbing will be in touch
                  with you shortly via WhatsApp.
                </p>
              </div>
              <button
                onClick={() => setShowConfirmation(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors">
                <X size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};
