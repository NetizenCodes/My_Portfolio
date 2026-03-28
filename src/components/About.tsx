import { motion } from "motion/react";
import { Terminal, Code2, Database, BrainCircuit } from "lucide-react";

export function About() {
  return (
    <section id="about" className="relative py-24 overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-white mb-4">
            About <span className="text-blue-500">Me</span>
          </h2>
          <div className="h-1 w-20 bg-blue-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6 text-slate-300 text-lg leading-relaxed"
          >
            <p>
              I am a motivated mechatronics student with a growing foundation in
              AI and machine learning. My journey blends the physical world of
              engineering with the digital realm of intelligent systems.
            </p>
            <p>
              I am experienced in Python programming, data analysis, and
              building basic models. I am deeply passionate about creating
              intelligent systems and continuously improving my technical skills
              through hands-on projects and self-driven learning.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="glass-card p-4 flex items-center gap-4">
                <div className="p-3 bg-blue-500/20 rounded-lg text-blue-400">
                  <BrainCircuit size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-white">AI Models</h4>
                  <p className="text-sm text-slate-400">Scikit-learn</p>
                </div>
              </div>
              <div className="glass-card p-4 flex items-center gap-4">
                <div className="p-3 bg-cyan-500/20 rounded-lg text-cyan-400">
                  <Database size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Data Analysis</h4>
                  <p className="text-sm text-slate-400">Pandas, Numpy</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: SVG Animation (Terminal/Code) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative"
          >
            <div className="glass-card overflow-hidden border border-slate-700/50 shadow-2xl">
              {/* Terminal Header */}
              <div className="flex items-center gap-2 bg-slate-800/80 px-4 py-3 border-b border-slate-700/50">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="mx-auto flex items-center gap-2 text-xs text-slate-400 font-mono">
                  <Terminal size={14} />
                  <span>pristine@ai-dev: ~</span>
                </div>
              </div>

              {/* Terminal Body */}
              <div className="p-6 font-mono text-sm sm:text-base bg-slate-900/90 h-[300px] overflow-hidden relative">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1 }}
                  className="space-y-2"
                >
                  <div className="flex text-green-400">
                    <span className="mr-2">$</span>
                    <motion.span
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 2, ease: "linear" }}
                      className="overflow-hidden whitespace-nowrap border-r-2 border-green-400 pr-1"
                      style={{ display: "inline-block" }}
                    >
                      python train_model.py --dataset=portfolio
                    </motion.span>
                  </div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2.5 }}
                    className="text-slate-300 space-y-1"
                  >
                    <p>[INFO] Loading data...</p>
                    <p>[INFO] Initializing neural network...</p>
                    <p className="text-blue-400">
                      Epoch 1/10: Loss: 0.8542 - Accuracy: 0.65
                    </p>
                    <p className="text-blue-400">
                      Epoch 5/10: Loss: 0.3120 - Accuracy: 0.88
                    </p>
                    <p className="text-blue-400">
                      Epoch 10/10: Loss: 0.0941 - Accuracy: 0.98
                    </p>
                    <p className="text-green-400 font-bold mt-2">
                      Model trained successfully! ✨
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 4 }}
                    className="flex text-green-400 mt-4"
                  >
                    <span className="mr-2">$</span>
                    <span className="animate-pulse">_</span>
                  </motion.div>
                </motion.div>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-blue-500/20 blur-2xl rounded-full" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-cyan-500/20 blur-3xl rounded-full" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
