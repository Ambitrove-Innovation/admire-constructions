import React from "react";
import { motion } from "motion/react";
import { HelpCircle, AlertTriangle, Lightbulb, Phone } from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export const SupportPage = () => {
  const faqs = [
    {
      q: "What should I do in a plumbing emergency?",
      a: "First, locate and turn off your main water supply valve to prevent further damage. Then, call us immediately at 060 374 4873. We are available 24/7 for emergencies.",
    },
    {
      q: "How often should I service my geyser?",
      a: "We recommend a professional geyser service every 2-3 years to check the sacrificial anode, pressure valves, and overall condition to prevent bursts.",
    },
    {
      q: "Why is my water bill suddenly so high?",
      a: "This often indicates a hidden leak. Check your toilets for running water or look for damp spots on walls. We can perform professional leak detection to find the source.",
    },
    {
      q: "Do you offer solar geyser installations?",
      a: "Yes, we specialize in both electric and solar geyser installations and maintenance, helping you save on energy costs.",
    },
  ];

  return (
    <main className="pt-32 pb-20">
      <div className="container-custom">
        <motion.div {...fadeInUp} className="max-w-3xl mb-16">
          <h1 className="text-5xl md:text-7xl mb-8">Support & FAQ</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Need help or have questions? We've compiled common plumbing issues
            and emergency tips to help you manage your home's plumbing.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
          <motion.div
            {...fadeInUp}
            className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
            <div className="bg-red-50 text-red-600 p-4 rounded-2xl inline-block mb-6">
              <AlertTriangle size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-4">Emergency?</h3>
            <p className="text-gray-600 mb-6">
              If you have a burst pipe or major leak, turn off your main water
              valve immediately.
            </p>
            <a
              href="tel:+27603744873"
              className="text-red-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
              Call Emergency Line <Phone size={18} />
            </a>
          </motion.div>

          <motion.div
            {...fadeInUp}
            transition={{ delay: 0.1 }}
            className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
            <div className="bg-blue-50 text-blue-600 p-4 rounded-2xl inline-block mb-6">
              <HelpCircle size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-4">Have a Question?</h3>
            <p className="text-gray-600 mb-6">
              Check our FAQs below or reach out via WhatsApp for immediate
              response.
            </p>
            <a
              href="https://wa.me/27603744873"
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
              WhatsApp Us <Phone size={18} />
            </a>
          </motion.div>

          <motion.div
            {...fadeInUp}
            transition={{ delay: 0.2 }}
            className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
            <div className="bg-green-50 text-green-600 p-4 rounded-2xl inline-block mb-6">
              <Lightbulb size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-4">Pro Tips</h3>
            <p className="text-gray-600 mb-6">
              Regular maintenance can prevent costly repairs. Call us for
              maintenance schedules.
            </p>
            <a
              href="tel:+27603744873"
              className="text-green-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
              Schedule Service <Phone size={18} />
            </a>
          </motion.div>
        </div>

        {/* FAQ Section */}
        <motion.div {...fadeInUp} className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                {...fadeInUp}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl border border-gray-100 hover:border-accent hover:shadow-lg transition-all group">
                <h4 className="text-lg font-bold text-primary mb-3 group-hover:text-accent transition-colors">
                  {faq.q}
                </h4>
                <p className="text-gray-600 leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </main>
  );
};
