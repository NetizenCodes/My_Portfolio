import { useRef } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Predictive Maintenance Model",
    description:
      "A machine learning model built with Scikit-Learn to predict equipment failure based on sensor data, reducing downtime by 25%.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop",
    tags: ["Python", "Scikit-Learn", "Pandas", "Matplotlib"],
    featured: true,
    github: "#",
    demo: "#",
  },
  {
    title: "Customer Segmentation Analysis",
    description:
      "Clustered e-commerce customers using K-Means to identify distinct purchasing behaviors and optimize marketing strategies.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    tags: ["Python", "Numpy", "Seaborn", "Clustering"],
    featured: false,
    github: "#",
    demo: "#",
  },
  {
    title: "Automated Data Pipeline",
    description:
      "Python scripts to automate the extraction, transformation, and loading (ETL) of daily sales data into a centralized database.",
    image:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=800&auto=format&fit=crop",
    tags: ["Python", "SQL", "Automation", "ETL"],
    featured: false,
    github: "#",
    demo: "#",
  },
  {
    title: "Image Classification App",
    description:
      "A basic computer vision application that classifies images into categories using a pre-trained neural network.",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop",
    tags: ["Python", "TensorFlow", "OpenCV", "Streamlit"],
    featured: true,
    github: "#",
    demo: "#",
  },
];

export function Projects() {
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
    <section id="projects" className="py-24 relative overflow-hidden">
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
              Featured <span className="text-blue-500">Projects</span>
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
          <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-[#020617] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-[#020617] to-transparent z-10 pointer-events-none" />

          <div
            ref={scrollRef}
            className="flex gap-8 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-12 pt-4 px-4 -mx-4 items-center"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex-shrink-0 snap-center group ${
                  project.featured
                    ? "w-[85vw] md:w-[600px]"
                    : "w-[85vw] md:w-[450px]"
                }`}
              >
                <div className="glass-card overflow-hidden h-full border border-slate-700/50 hover:border-blue-500/50 transition-all duration-500 hover:shadow-[0_0_40px_rgba(59,130,246,0.3)] flex flex-col">
                  <div className="relative overflow-hidden aspect-video">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent opacity-80" />

                    {/* Overlay Actions */}
                    <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-slate-900/40 backdrop-blur-sm">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="p-3 rounded-full bg-white/10 hover:bg-blue-500 text-white transition-colors"
                      >
                        <Github size={24} />
                      </a>
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="p-3 rounded-full bg-white/10 hover:bg-blue-500 text-white transition-colors"
                      >
                        <ExternalLink size={24} />
                      </a>
                    </div>
                  </div>

                  <div className="p-6 flex-grow flex flex-col">
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-auto">
                      {project.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 text-xs font-medium rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20"
                        >
                          {tag}
                        </span>
                      ))}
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
