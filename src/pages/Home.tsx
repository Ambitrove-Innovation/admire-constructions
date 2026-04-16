import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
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
  ChevronRight
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export const Home = ({ setActivePage }: { setActivePage: (page: string) => void }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const heroImages = [
    { 
      src: "/images/admire_design.jpg", 
      alt: "Modern House Design",
      title: "Luxury Bathroom Renovation",
      subtitle: "Transforming your vision into a practical, elegant reality."
    },
    { 
      src: "/images/clean_bathroom_shot.jpg", 
      alt: "Professional Bathroom Finish",
      title: "Precision Plumbing Installation",
      subtitle: "Meticulous attention to detail in every fixture we install."
    },
    { 
      src: "/images/remodeled_bathroom.webp", 
      alt: "High-end Renovation",
      title: "24/7 Emergency Repairs",
      subtitle: "Fast response times when you need us most, anywhere in Joburg."
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroImages.length]);

  const nextImage = () => setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
  const prevImage = () => setCurrentImageIndex((prev) => (prev - 1 + heroImages.length) % heroImages.length);

  const services = [
    { icon: <Droplets />, title: 'Drain Unblocking', desc: 'Fast clearing of blocked drains and pipes.' },
    { icon: <Wrench />, title: 'Burst Pipe Repairs', desc: 'Emergency repair for leaking or burst pipes.' },
    { icon: <Flame />, title: 'Geyser Installation', desc: 'Professional geyser setup and maintenance.' },
    { icon: <HomeIcon />, title: 'Toilet Repairs', desc: 'Fixing leaks, flushes, and blockages.' },
    { icon: <Droplets />, title: 'Roof Leak Repairs', desc: 'Protecting your home from water damage.' },
    { icon: <Flame />, title: 'Solar Geyser Services', desc: 'Eco-friendly hot water solutions.' },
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
          {/* Subtle vignette instead of heavy overlay */}
          <div className="absolute inset-0 bg-black/10 z-10 pointer-events-none" />
          
          {/* Carousel Controls */}
          <div className="absolute bottom-10 right-10 z-30 flex gap-4">
            <button 
              onClick={prevImage}
              className="p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-all"
              aria-label="Previous image"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={nextImage}
              className="p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-all"
              aria-label="Next image"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        <div className="container-custom relative z-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:pr-12"
          >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentImageIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="inline-flex items-center gap-2 bg-black/40 backdrop-blur-xl border border-white/10 text-white px-4 py-2 rounded-full text-sm font-bold mb-6 shadow-2xl">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                    </span>
                    AVAILABLE 24/7 IN JOHANNESBURG
                  </div>
                  <h1 className="text-3xl md:text-7xl font-display font-bold text-white drop-shadow-2xl leading-[1.1] mb-6">
                    {heroImages[currentImageIndex].title.split(' ').map((word, i) => (
                      <React.Fragment key={i}>
                        {word === 'Plumbing' || word === 'Renovation' || word === 'Repairs' ? <span className="text-accent">{word} </span> : word + ' '}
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
                className="bg-primary text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
              >
                <Phone size={20} />
                Call Now
              </a>
              <a 
                href="https://wa.me/27603744873?text=Hi%20Admire%20Plumbing%2C%20I%20need%20help%20with%20a%20plumbing%20issue."
                target="_blank"
                rel="noreferrer"
                className="bg-[#25D366] text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-[#20bd5a] transition-all shadow-lg shadow-green-500/20"
              >
                <MessageCircle size={20} />
                WhatsApp Now
              </a>
            </div>

            <div className="mb-5 mt-12 bg-black/40 backdrop-blur-xl border border-white/10 p-6 rounded-2xl max-w-md flex items-center gap-4 shadow-2xl">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                    <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
              <div>
                <p className="text-sm font-bold text-white">Trusted by 100+ Clients</p>
                <p className="text-xs text-white/70">Across Johannesburg & Surrounding Areas</p>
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
            <span className="font-bold text-primary">24/7 Emergency Availability</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-accent/10 p-2 rounded-lg text-accent">
              <MapPin size={24} />
            </div>
            <span className="font-bold text-primary">Serving Johannesburg</span>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <motion.div {...fadeInUp} className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl mb-6">Our Expert Services</h2>
            <p className="text-gray-600 text-lg">
              We provide a wide range of plumbing solutions tailored to meet your specific needs, ensuring quality and durability.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                {...fadeInUp}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all group border border-gray-100"
              >
                <div className="bg-background w-16 h-16 rounded-2xl flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
                  {React.cloneElement(service.icon as React.ReactElement, { size: 32 })}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-500 mb-6 leading-relaxed">{service.desc}</p>
                <button 
                  onClick={() => setActivePage('services')}
                  className="text-accent font-bold flex items-center gap-2 group-hover:gap-3 transition-all"
                >
                  Learn More <ArrowRight size={18} />
                </button>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <button 
              onClick={() => setActivePage('services')}
              className="bg-primary text-white px-10 py-4 rounded-full font-bold hover:bg-primary/90 transition-all"
            >
              View All Services
            </button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-primary text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/5 -skew-x-12 translate-x-1/4" />
        <div className="container-custom grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
          <motion.div {...fadeInUp}>
            <h2 className="text-3xl md:text-5xl mb-8">Why Choose Admire Plumbing?</h2>
            <div className="space-y-8">
              {[
                { title: 'Fast Response Times', desc: 'We understand that plumbing emergencies can\'t wait. We arrive quickly to minimize damage.' },
                { title: 'Reliable Workmanship', desc: 'Our team consists of skilled professionals who take pride in their work and deliver lasting results.' },
                { title: 'Affordable Pricing', desc: 'High-quality service doesn\'t have to break the bank. We offer competitive and transparent pricing.' },
                { title: 'Clean & Professional', desc: 'We respect your property and ensure a clean workspace after every job is completed.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="bg-accent p-1 h-6 w-6 rounded-full shrink-0 flex items-center justify-center">
                    <CheckCircle2 size={16} className="text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                    <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div 
            {...fadeInUp}
            transition={{ delay: 0.2 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden border-8 border-white/10 shadow-2xl">
              <img src="/images/bathroom_and_shower.jpg" alt="Our Work" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-accent p-8 rounded-3xl shadow-2xl">
              <p className="text-4xl font-display font-bold mb-1">10+</p>
              <p className="text-sm font-bold opacity-80 uppercase tracking-wider">Years Experience</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-accent text-white">
        <div className="container-custom text-center">
          <motion.div {...fadeInUp}>
            <h2 className="text-3xl md:text-6xl mb-8">Need a plumber right now?</h2>
            <p className="text-xl opacity-90 mb-12 max-w-2xl mx-auto">
              Don't let a small leak become a big problem. Our team is ready to help you 24/7.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <a 
                href="tel:+27603744873"
                className="bg-white text-accent px-12 py-5 rounded-2xl font-bold text-xl hover:bg-gray-100 transition-all flex items-center justify-center gap-3"
              >
                <Phone size={24} />
                Call +27 60 374 4873
              </a>
              <a 
                href="https://wa.me/27603744873?text=Hi%20Admire%20Plumbing%2C%20I%20need%20help%20with%20a%20plumbing%20issue."
                target="_blank"
                rel="noreferrer"
                className="bg-primary text-white px-12 py-5 rounded-2xl font-bold text-xl hover:bg-primary/90 transition-all flex items-center justify-center gap-3"
              >
                <MessageCircle size={24} />
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};
