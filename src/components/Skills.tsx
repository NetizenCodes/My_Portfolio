import { motion } from "motion/react";
import { Database, Brain, Activity, BarChart3 } from "lucide-react";

const skills = [
  {
    title: "Data Processing & Cleaning",
    description:
      "Expertise in handling raw data, cleaning, and preprocessing using Pandas and NumPy to ensure high-quality inputs for models.",
    icon: Database,
    color: "from-blue-500/20 to-blue-600/5",
    iconColor: "text-blue-400",
    borderColor: "border-blue-500/20",
    hoverBorder: "hover:border-blue-500/50",
  },
  {
    title: "Supervised Learning",
    description:
      "Building predictive models using regression and classification algorithms to solve real-world problems.",
    icon: Brain,
    color: "from-cyan-500/20 to-cyan-600/5",
    iconColor: "text-cyan-400",
    borderColor: "border-cyan-500/20",
    hoverBorder: "hover:border-cyan-500/50",
  },
  {
    title: "Model Evaluation",
    description:
      "Assessing model performance using metrics like accuracy, precision, and recall to ensure reliability and robustness.",
    icon: Activity,
    color: "from-indigo-500/20 to-indigo-600/5",
    iconColor: "text-indigo-400",
    borderColor: "border-indigo-500/20",
    hoverBorder: "hover:border-indigo-500/50",
  },
  {
    title: "Data Visualization",
    description:
      "Creating insightful visual representations of data to communicate findings effectively and drive decision-making.",
    icon: BarChart3,
    color: "from-sky-500/20 to-sky-600/5",
    iconColor: "text-sky-400",
    borderColor: "border-sky-500/20",
    hoverBorder: "hover:border-sky-500/50",
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-white mb-4">
            My <span className="text-blue-500">Expertise</span>
          </h2>
          <div className="h-1 w-20 bg-blue-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className={`group relative overflow-hidden rounded-3xl border ${skill.borderColor} ${skill.hoverBorder} bg-gradient-to-br ${skill.color} p-8 transition-all duration-300 backdrop-blur-sm`}
            >
              <div className="absolute inset-0 bg-slate-900/50 -z-10" />

              <div className="flex items-start gap-6">
                <div
                  className={`rounded-2xl bg-slate-800/80 p-4 shadow-lg border border-white/5 ${skill.iconColor}`}
                >
                  <skill.icon size={32} />
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                    {skill.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed">
                    {skill.description}
                  </p>
                </div>
              </div>

              {/* Decorative glow on hover */}
              <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-white/5 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
