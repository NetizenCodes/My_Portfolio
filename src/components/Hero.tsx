import { motion } from "motion/react";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20"
    >
      {/* Background Orbs */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            x: [0, 50, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[20%] -left-[10%] h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.2, 0.4, 0.2],
            x: [0, -50, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute top-[40%] -right-[10%] h-[600px] w-[600px] rounded-full bg-cyan-500/20 blur-[150px]"
        />
      </div>

      <div className="container relative z-10 mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-start gap-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500"></span>
              </span>
              Available for new opportunities
            </div>

            <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl lg:text-8xl">
              <span className="block text-slate-300">Hi, I'm</span>
              <span className="block bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent pb-2">
                Ugbong Pristine
              </span>
            </h1>

            <p className="max-w-xl text-lg text-slate-400 sm:text-xl leading-relaxed">
              AI and Machine Learning Enthusiast & Junior Developer. Passionate
              about building intelligent systems and solving complex problems
              with data.
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-4">
              <a
                href="#contact"
                className="group relative inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-blue-500 hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]"
              >
                Contact Me
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-700 bg-slate-800/50 px-8 py-4 text-sm font-semibold text-slate-300 transition-all hover:bg-slate-800 hover:text-white"
              >
                View Work
              </a>
            </div>

            <div className="mt-8 flex items-center gap-6">
              <a
                href="mailto:pristineunimakpushu@gmail.com"
                className="text-slate-400 hover:text-blue-400 transition-colors"
              >
                <Mail className="h-6 w-6" />
                <span className="sr-only">Email</span>
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="text-slate-400 hover:text-blue-400 transition-colors"
              >
                <Github className="h-6 w-6" />
                <span className="sr-only">GitHub</span>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="text-slate-400 hover:text-blue-400 transition-colors"
              >
                <Linkedin className="h-6 w-6" />
                <span className="sr-only">LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* Right side Visual/Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative mx-auto w-full max-w-lg aspect-square">
              {/* Abstract AI/Tech Graphic */}
              <div className="absolute inset-0 rounded-full border border-blue-500/20 animate-[spin_20s_linear_infinite]" />
              <div className="absolute inset-4 rounded-full border border-cyan-500/30 border-dashed animate-[spin_15s_linear_infinite_reverse]" />
              <div className="absolute inset-12 rounded-full border border-blue-400/20 animate-[spin_25s_linear_infinite]" />

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-64 h-64 glass rounded-3xl overflow-hidden flex items-center justify-center border border-white/10 shadow-[0_0_50px_rgba(59,130,246,0.3)]">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-500/20" />

                  {/* Neural Network SVG representation */}
                  <svg
                    viewBox="0 0 100 100"
                    className="w-32 h-32 text-blue-400 drop-shadow-[0_0_10px_rgba(59,130,246,0.8)]"
                  >
                    <motion.path
                      d="M20,20 L50,50 L80,20 M20,50 L50,50 L80,50 M20,80 L50,50 L80,80"
                      stroke="currentColor"
                      strokeWidth="2"
                      fill="none"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        repeatType: "reverse",
                      }}
                    />
                    <circle cx="20" cy="20" r="4" fill="currentColor" />
                    <circle cx="20" cy="50" r="4" fill="currentColor" />
                    <circle cx="20" cy="80" r="4" fill="currentColor" />
                    <circle
                      cx="50"
                      cy="50"
                      r="6"
                      fill="currentColor"
                      className="text-cyan-400"
                    />
                    <circle cx="80" cy="20" r="4" fill="currentColor" />
                    <circle cx="80" cy="50" r="4" fill="currentColor" />
                    <circle cx="80" cy="80" r="4" fill="currentColor" />
                  </svg>
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute top-10 right-10 glass px-4 py-2 rounded-xl border border-white/10 flex items-center gap-2"
              >
                <div className="w-2 h-2 rounded-full bg-green-400" />
                <span className="text-xs font-medium text-slate-300">
                  Python
                </span>
              </motion.div>

              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute bottom-20 left-0 glass px-4 py-2 rounded-xl border border-white/10 flex items-center gap-2"
              >
                <div className="w-2 h-2 rounded-full bg-blue-400" />
                <span className="text-xs font-medium text-slate-300">
                  Machine Learning
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
