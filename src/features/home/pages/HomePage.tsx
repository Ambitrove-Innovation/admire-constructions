import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Phone,
  MessageCircle,
  CheckCircle2,
  Clock,
  ShieldCheck,
  MapPin,
  Droplets,
  Wrench,
  Flame,
  Home as HomeIcon,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/src/shared/utils/cn";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export const HomePage = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const heroImages = [
    {
      src: "/images/admire_design.jpg",
      alt: "Modern House Design",
      title: "Luxury Bathroom Renovation",
      subtitle: "Transforming your vision into a practical, elegant reality.",
    },
    {
      src: "/images/clean_bathroom_shot.jpg",
      alt: "Professional Bathroom Finish",
      title: "Precision Plumbing Installation",
      subtitle: "Meticulous attention to detail in every fixture we install.",
    },
    {
      src: "/images/remodeled_bathroom.webp",
      alt: "High-end Renovation",
      title: "24/7 Emergency Repairs",
      subtitle:
        "Fast response times when you need us most, anywhere in Joburg.",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroImages.length]);

  const nextImage = () =>
    setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
  const prevImage = () =>
    setCurrentImageIndex(
      (prev) => (prev - 1 + heroImages.length) % heroImages.length,
    );

  const services = [
    {
      icon: <Droplets />,
      title: "Drain Unblocking",
      desc: "Fast clearing of blocked drains and pipes.",
    },
    {
      icon: <Wrench />,
      title: "Burst Pipe Repairs",
      desc: "Emergency repair for leaking or burst pipes.",
    },
    {
      icon: <Flame />,
      title: "Geyser Installation",
      desc: "Professional geyser setup and maintenance.",
    },
    {
      icon: <HomeIcon />,
      title: "Toilet Repairs",
      desc: "Fixing leaks, flushes, and blockages.",
    },
    {
      icon: <Droplets />,
      title: "Roof Leak Repairs",
      desc: "Protecting your home from water damage.",
    },
    {
      icon: <Flame />,
      title: "Solar Geyser Services",
      desc: "Eco-friendly hot water solutions.",
    },
  ];

  return (
    <main className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentImageIndex}
              src={heroImages[currentImageIndex].src}
              alt={heroImages[currentImageIndex].alt}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-black/10 z-10 pointer-events-none" />

          <div className="absolute bottom-10 right-10 z-30 flex gap-4">
            <button
              onClick={prevImage}
              className="p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-all"
              aria-label="Previous image">
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextImage}
              className="p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-all"
              aria-label="Next image">
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        <div className="container-custom relative z-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:pr-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentImageIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}>
                <div className="inline-flex items-center gap-2 bg-black/40 backdrop-blur-xl border border-white/10 text-white px-4 py-2 rounded-full text-sm font-bold mb-6 shadow-2xl">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                  </span>
                  AVAILABLE 24/7 IN JOHANNESBURG
                </div>
                <h1 className="text-3xl md:text-7xl font-display font-bold text-white drop-shadow-2xl leading-[1.1] mb-6">
                  {heroImages[currentImageIndex].title
                    .split(" ")
                    .map((word, i) => (
                      <React.Fragment key={i}>
                        {word === "Plumbing" ||
                        word === "Renovation" ||
                        word === "Repairs" ? (
                          <span className="text-accent">{word} </span>
                        ) : (
                          word + " "
                        )}
                        {i === 1 && <br />}
                      </React.Fragment>
                    ))}
                </h1>
                <p className="text-lg md:text-xl text-white bg-black/40 px-6 py-4 rounded-xl backdrop-blur-xl border border-white/10 drop-shadow-lg mb-10 max-w-lg leading-relaxed">
                  {heroImages[currentImageIndex].subtitle}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+27603744873"
                className="bg-primary text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                <Phone size={20} />
                Call Now
              </a>
              <a
                href="https://wa.me/27603744873?text=Hi%20Admire%20Plumbing%2C%20I%20need%20help%20with%20a%20plumbing%20issue."
                target="_blank"
                rel="noreferrer"
                className="bg-[#25D366] text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-[#20bd5a] transition-all shadow-lg shadow-green-500/20">
                <MessageCircle size={20} />
                WhatsApp Now
              </a>
            </div>

            <div className="mb-5 mt-12 bg-black/40 backdrop-blur-xl border border-white/10 p-6 rounded-2xl max-w-md flex items-center gap-4 shadow-2xl">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                    <img
                      src={`https://picsum.photos/seed/user${i}/100/100`}
                      alt="User"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </div>
              <div>
                <p className="text-sm font-bold text-white">
                  Trusted by 100+ Clients
                </p>
                <p className="text-xs text-white/70">
                  Across Johannesburg & Surrounding Areas
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="bg-white py-12 border-y border-gray-100">
        <div className="container-custom flex flex-wrap justify-center md:justify-between gap-8 md:gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-accent/10 p-2 rounded-lg text-accent">
              <ShieldCheck size={24} />
            </div>
            <span className="font-bold text-primary">Experienced Services</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-accent/10 p-2 rounded-lg text-accent">
              <Clock size={24} />
            </div>
            <span className="font-bold text-primary">
              24/7 Emergency Availability
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-accent/10 p-2 rounded-lg text-accent">
              <MapPin size={24} />
            </div>
            <span className="font-bold text-primary">Serving Johannesburg</span>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container-custom">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              Our Core Services
            </h2>
            <div className="h-1 w-20 bg-accent rounded-full mx-auto mb-6" />
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Professional plumbing solutions for all your residential and
              commercial needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div
                key={i}
                {...fadeInUp}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl border border-gray-100 hover:border-accent hover:shadow-lg transition-all group">
                <div className="bg-accent/10 text-accent p-4 rounded-2xl inline-block mb-6 group-hover:bg-accent group-hover:text-white transition-all">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 group-hover:text-accent transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 group-hover:text-gray-700 transition-colors">
                  {service.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
