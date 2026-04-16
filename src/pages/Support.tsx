import React from 'react';
import { motion } from 'motion/react';
import { HelpCircle, AlertTriangle, Lightbulb, Phone } from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export const Support = () => {
  const faqs = [
    {
      q: 'What should I do in a plumbing emergency?',
      a: 'First, locate and turn off your main water supply valve to prevent further damage. Then, call us immediately at 060 374 4873. We are available 24/7 for emergencies.'
    },
    {
      q: 'How often should I service my geyser?',
      a: 'We recommend a professional geyser service every 2-3 years to check the sacrificial anode, pressure valves, and overall condition to prevent bursts.'
    },
    {
      q: 'Why is my water bill suddenly so high?',
      a: 'This often indicates a hidden leak. Check your toilets for running water or look for damp spots on walls. We can perform professional leak detection to find the source.'
    },
    {
      q: 'Do you offer solar geyser installations?',
      a: 'Yes, we specialize in both electric and solar geyser installations and maintenance, helping you save on energy costs.'
    }
  ];

  return (
    <main className="pt-32 pb-20">
      <div className="container-custom">
        <motion.div {...fadeInUp} className="max-w-3xl mb-16">
          <h1 className="text-5xl md:text-7xl mb-8">Support & FAQ</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Need help or have questions? We've compiled common plumbing issues and emergency tips to help you manage your home's plumbing.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
          <motion.div {...fadeInUp} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
            <div className="bg-red-50 text-red-600 p-4 rounded-2xl inline-block mb-6">
              <AlertTriangle size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-4">Emergency?</h3>
            <p className="text-gray-600 mb-6">If you have a burst pipe or major leak, turn off your main water valve immediately.</p>
            <a href="tel:+27603744873" className="text-red-600 font-bold flex items-center gap-2">
              Call Emergency Line <Phone size={18} />
            </a>
          </motion.div>

          <motion.div {...fadeInUp} transition={{ delay: 0.1 }} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
            <div className="bg-blue-50 text-blue-600 p-4 rounded-2xl inline-block mb-6">
              <Lightbulb size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-4">Quick Tips</h3>
            <p className="text-gray-600 mb-6">Regularly check your taps and toilets for small leaks to save on water bills and prevent damage.</p>
          </motion.div>

          <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
            <div className="bg-green-50 text-green-600 p-4 rounded-2xl inline-block mb-6">
              <HelpCircle size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-4">Expert Advice</h3>
            <p className="text-gray-600 mb-6">Not sure what's wrong? Send us a photo on WhatsApp for a quick preliminary assessment.</p>
          </motion.div>
        </div>

        <motion.div {...fadeInUp} className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl mb-10 text-center">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
                <h4 className="text-xl font-bold mb-3 flex items-start gap-3">
                  <span className="text-accent">Q:</span> {faq.q}
                </h4>
                <p className="text-gray-600 leading-relaxed pl-8">
                  <span className="font-bold text-primary">A:</span> {faq.a}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div {...fadeInUp} className="mt-20 bg-primary text-white p-12 rounded-[40px] text-center">
          <h2 className="text-3xl mb-6">Still need assistance?</h2>
          <p className="text-gray-400 mb-10 max-w-xl mx-auto">Our team is standing by to help you with any plumbing concerns you might have.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="tel:+27603744873" className="bg-accent text-white px-8 py-4 rounded-xl font-bold hover:bg-accent/90 transition-all">
              Call 060 374 4873
            </a>
            <a href="https://wa.me/27603744873" className="bg-white text-primary px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all">
              WhatsApp Us
            </a>
          </div>
        </motion.div>
      </div>
    </main>
  );
};
