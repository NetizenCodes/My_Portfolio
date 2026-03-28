import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const experiences = [
  {
    title: "Data Analysis & Cleaning",
    description:
      "Executed comprehensive data analysis and cleaning projects, transforming messy datasets into structured formats ready for machine learning pipelines.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    color: "from-blue-500/20",
  },
  {
    title: "Model Building with Scikit-Learn",
    description:
      "Designed and implemented foundational machine learning models using Scikit-Learn, focusing on regression and classification tasks.",
    image:
      "https://images.unsplash.com/photo-1527474305487-b87b222841cc?q=80&w=800&auto=format&fit=crop",
    color: "from-cyan-500/20",
  },
  {
    title: "Python Data Processing Scripts",
    description:
      "Developed automated Python scripts for efficient data processing, reducing manual workload and improving data accuracy.",
    image:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop",
    color: "from-indigo-500/20",
  },
  {
    title: "AI Tool Exploration & Integration",
    description:
      "Explored cutting-edge AI tools and integrated them into existing workflows to enhance productivity and system intelligence.",
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop",
    color: "from-sky-500/20",
  },
];

export function Experience() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -400, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 400, behavior: "smooth" });
    }
  };

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex items-end justify-between"
        >
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-white mb-4">
              My <span className="text-blue-500">Experience</span>
            </h2>
            <div className="h-1 w-20 bg-blue-500 rounded-full" />
          </div>

          <div className="hidden md:flex gap-4">
            <button
              onClick={scrollLeft}
              className="p-3 rounded-full glass hover:bg-white/10 transition-colors text-white"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={scrollRight}
              className="p-3 rounded-full glass hover:bg-white/10 transition-colors text-white"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </motion.div>

        <div className="relative">
          {/* Fading edges for scroll area */}
          <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-[#020617] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-[#020617] to-transparent z-10 pointer-events-none" />

          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-8 pt-4 px-4 -mx-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="min-w-[300px] md:min-w-[400px] flex-shrink-0 snap-center group"
              >
                <div className="glass-card overflow-hidden h-full border border-slate-700/50 hover:border-blue-500/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]">
                  <div className="relative h-48 overflow-hidden">
                    <div
                      className={`absolute inset-0 bg-gradient-to-t ${exp.color} to-transparent z-10 opacity-60 mix-blend-overlay`}
                    />
                    <img
                      src={exp.image}
                      alt={exp.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent z-10" />
                  </div>

                  <div className="p-8 relative z-20 -mt-12">
                    <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl p-6 border border-white/10 shadow-xl transform transition-transform duration-300 group-hover:-translate-y-2">
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                        {exp.title}
                      </h3>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
