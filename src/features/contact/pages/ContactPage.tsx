import React from "react";
import { motion } from "motion/react";
import { Phone, MapPin, Clock, MessageCircle, Send } from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export const ContactPage = () => {
  return (
    <main className="pt-32 pb-20">
      <div className="container-custom">
        <motion.div {...fadeInUp} className="max-w-3xl mb-16">
          <h1 className="text-5xl md:text-7xl mb-8">Get In Touch</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Ready to fix your plumbing issues? Contact us via phone, WhatsApp,
            or the form below. We're available 24/7 for all emergencies.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div {...fadeInUp} className="space-y-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                <div className="bg-accent/10 text-accent p-3 rounded-xl inline-block mb-4">
                  <Phone size={24} />
                </div>
                <h3 className="font-bold text-lg mb-2">Phone</h3>
                <p className="text-gray-600">060 374 4873</p>
              </div>
              <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                <div className="bg-accent/10 text-accent p-3 rounded-xl inline-block mb-4">
                  <MessageCircle size={24} />
                </div>
                <h3 className="font-bold text-lg mb-2">WhatsApp</h3>
                <p className="text-gray-600">Available 24/7</p>
              </div>
              <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                <div className="bg-accent/10 text-accent p-3 rounded-xl inline-block mb-4">
                  <MapPin size={24} />
                </div>
                <h3 className="font-bold text-lg mb-2">Address</h3>
                <p className="text-gray-600">
                  40 Berea Rd, Bertrams, Johannesburg, 2094
                </p>
              </div>
              <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                <div className="bg-accent/10 text-accent p-3 rounded-xl inline-block mb-4">
                  <Clock size={24} />
                </div>
                <h3 className="font-bold text-lg mb-2">Hours</h3>
                <p className="text-gray-600">Open 24 Hours</p>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden h-75 shadow-lg border-4 border-white">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14324.04939749!2d28.066403!3d-26.190597!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e9563a5326a56fd%3A0x90dd756396f774b!2sAdmire%20Plumbing!5e0!3m2!1sen!2sza!4v1712560000000!5m2!1sen!2sza"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                title="Admire Plumbing Location"></iframe>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            {...fadeInUp}
            transition={{ delay: 0.2 }}
            className="bg-white p-10 rounded-[40px] shadow-xl border border-gray-100">
            <h2 className="text-3xl font-bold mb-8">Send a Message</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-primary uppercase tracking-wider">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full px-6 py-4 bg-background rounded-xl border-none focus:ring-2 focus:ring-accent transition-all outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-primary uppercase tracking-wider">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="012 345 6789"
                    className="w-full px-6 py-4 bg-background rounded-xl border-none focus:ring-2 focus:ring-accent transition-all outline-none"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-primary uppercase tracking-wider">
                  Service Needed
                </label>
                <select className="w-full px-6 py-4 bg-background rounded-xl border-none focus:ring-2 focus:ring-accent transition-all outline-none appearance-none">
                  <option>Drain Unblocking</option>
                  <option>Burst Pipe Repair</option>
                  <option>Geyser Installation</option>
                  <option>Toilet Repair</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-primary uppercase tracking-wider">
                  Your Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your plumbing issue..."
                  className="w-full px-6 py-4 bg-background rounded-xl border-none focus:ring-2 focus:ring-accent transition-all outline-none resize-none"></textarea>
              </div>
              <button className="w-full bg-accent text-white py-5 rounded-xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-accent/90 transition-all shadow-lg shadow-accent/20">
                Send Message <Send size={20} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </main>
  );
};
