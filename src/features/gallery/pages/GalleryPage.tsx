import React, { useState } from "react";
import { motion } from "motion/react";
import { X, ZoomIn } from "lucide-react";
import { cn } from "@/src/shared/utils/cn";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export const GalleryPage = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const timelineSteps = [
    {
      phase: "01",
      title: "Initial Consultation & Design",
      description:
        "We start by understanding your vision and assessing the current plumbing infrastructure to create a comprehensive renovation plan.",
      src: "/images/admire_design.jpg",
      category: "Planning",
      date: "Week 1",
    },
    {
      phase: "02",
      title: "Structural Reconstruction",
      description:
        "Careful demolition and structural preparation. We ensure the foundation is solid before any new plumbing is installed.",
      src: "/images/2025-05-22(15).webp",
      category: "Reconstruction",
      date: "Week 2",
    },
    {
      phase: "03",
      title: "Infrastructure & Geyser Setup",
      description:
        "Installing high-efficiency geysers and laying down the core piping network using premium materials for long-term durability.",
      src: "/images/geyser.webp",
      category: "Infrastructure",
      date: "Week 3",
    },
    {
      phase: "04",
      title: "Architectural Renovation",
      description:
        "Transforming the space with modern architectural elements, ensuring all plumbing fixtures integrate seamlessly with the new design.",
      src: "/images/bathroom_renovation.webp",
      category: "Renovation",
      date: "Week 4",
    },
    {
      phase: "05",
      title: "Precision Installation",
      description:
        "Fitting luxury basins, showers, and toilets with meticulous attention to detail and leak-proof sealing.",
      src: "/images/bathroom_basin.jpg",
      category: "Installation",
      date: "Week 5",
    },
    {
      phase: "06",
      title: "Final Finishing & Handover",
      description:
        "A thorough quality check and final polish. We deliver a pristine, fully functional space that exceeds expectations.",
      src: "/images/clean_bathroom_shot.jpg",
      category: "Completion",
      date: "Week 6",
    },
  ];

  const additionalProjects = [
    {
      src: "/images/bathroom_and_shower.jpg",
      title: "Luxury Shower Suite",
      category: "Project",
    },
    {
      src: "/images/bathroom_renovation.webp",
      title: "Full Bath Remodel",
      category: "Project",
    },
    {
      src: "/images/remodeled_bathroom.webp",
      title: "Modern Guest Bath",
      category: "Project",
    },
    {
      src: "/images/interior_bathroom.jpg",
      title: "Fixture Detail",
      category: "Detail",
    },
  ];

  return (
    <main className="pt-32 pb-20 bg-background">
      <div className="container-custom">
        <motion.div {...fadeInUp} className="max-w-3xl mb-24">
          <h1 className="text-5xl md:text-7xl mb-8 font-display font-bold text-primary">
            Our Process
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            From initial concept to the final polish, we follow a systematic
            approach to ensure every renovation project is delivered with
            excellence.
          </p>
        </motion.div>

        {/* Timeline Sequence */}
        <div className="relative mb-32">
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gray-200 -translate-x-1/2 hidden md:block" />

          <div className="space-y-24">
            {timelineSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className={cn(
                  "relative flex flex-col md:flex-row items-center gap-8 md:gap-16 group/step",
                  index % 2 === 1 ? "md:flex-row-reverse" : "",
                )}>
                <div className="absolute left-0 md:left-1/2 top-0 md:top-1/2 w-4 h-4 bg-accent rounded-full -translate-x-1/2 md:-translate-y-1/2 z-10 border-4 border-white hidden md:block group-hover/step:scale-150 transition-transform duration-300" />

                <div className="w-full md:w-1/2">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="relative rounded-3xl overflow-hidden shadow-xl cursor-pointer group"
                    onClick={() => setSelectedImage(step.src)}>
                    <img
                      src={step.src}
                      alt={step.title}
                      className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/0 transition-colors" />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary uppercase tracking-wider">
                      {step.category}
                    </div>
                  </motion.div>
                </div>

                <div className="w-full md:w-1/2 text-left">
                  <motion.div
                    whileHover={{ x: 10 }}
                    className="transition-all duration-300">
                    <div className="inline-block px-4 py-1 rounded-full bg-accent/10 text-accent font-bold text-sm mb-4 group-hover/step:bg-accent group-hover/step:text-white transition-colors">
                      {step.phase} — {step.date}
                    </div>
                    <h3 className="text-3xl font-display font-bold text-primary mb-4 group-hover/step:text-accent transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-lg group-hover/step:text-gray-900 transition-colors">
                      {step.description}
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Additional Projects Grid */}
        <motion.div {...fadeInUp} className="mb-16">
          <h2 className="text-4xl font-display font-bold text-primary mb-4">
            Additional Projects
          </h2>
          <div className="h-1 w-20 bg-accent rounded-full mb-12" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalProjects.map((project, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="relative rounded-3xl overflow-hidden shadow-lg cursor-pointer group h-64"
                onClick={() => setSelectedImage(project.src)}>
                <img
                  src={project.src}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors flex items-end">
                  <div className="p-6 w-full text-white">
                    <p className="text-xs font-bold uppercase tracking-widest mb-2 text-accent">
                      {project.category}
                    </p>
                    <p className="text-lg font-bold">{project.title}</p>
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-white text-primary p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn size={20} />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl max-h-[90vh] w-full">
            <img
              src={selectedImage}
              alt="Gallery"
              className="w-full h-full rounded-3xl object-contain"
              referrerPolicy="no-referrer"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 bg-white text-primary p-3 rounded-full hover:bg-gray-100 transition-all">
              <X size={24} />
            </button>
          </motion.div>
        </motion.div>
      )}
    </main>
  );
};
