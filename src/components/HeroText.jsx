import { FlipWords } from "./FlipWords";
import { motion } from "framer-motion";
import { Github, Linkedin } from "lucide-react";
import { SiWhatsapp } from "react-icons/si"; // ✅ WhatsApp icon

const HeroText = () => {
  const words = ["Scalable", "Real-Time", "Efficient"];
  const variants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <div className="z-20 mt-20 text-center md:mt-40 md:text-left rounded-3xl bg-clip-text">
      {/* Desktop View */}
      <div className="hidden md:flex flex-col c-space">
        <motion.h1
          className="text-4xl font-medium"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1 }}
        >
          Hi I'm Manas Biswas
        </motion.h1>

        <div className="flex flex-col items-start">
          <motion.p
            className="text-5xl font-medium text-neutral-300"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.2 }}
          >
            A Full-Stack Developer <br /> Building
          </motion.p>

          <motion.div
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.5 }}
          >
            <FlipWords words={words} className="font-black text-white text-8xl" />
          </motion.div>

          <motion.p
            className="text-4xl font-medium text-neutral-300"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.8 }}
          >
            Web Applications
          </motion.p>

          {/* Resume & Icons */}
          <motion.div
            className="mt-8 flex items-center gap-4"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 2 }}
          >
            {/* Download Resume Button */}
            <a
              href="/assets/Manas_Biswas_Resume.pdf"
              download
              className="px-6 py-3 text-lg font-medium text-white border border-white/40 rounded-xl backdrop-blur-md bg-white/10 hover:bg-white/20 hover:border-white/60 transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.2)] hover:shadow-[0_0_25px_rgba(255,255,255,0.5)]"
            >
              Download Resume
            </a>

            {/* Social Icons */}
            <a
              href="https://github.com/stud-manasbiswas"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-gray-300 transition"
            >
              <Github size={28} />
            </a>

            <a
              href="https://www.linkedin.com/in/manas-biswas214/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-blue-400 transition"
            >
              <Linkedin size={28} />
            </a>

            <a
              href="https://wa.me/9270075267"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-green-400 transition"
            >
              <SiWhatsapp size={28} />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Mobile View */}
      <div className="flex flex-col space-y-6 md:hidden">
        <motion.p
          className="text-4xl font-medium"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1 }}
        >
          Hi, I'm Manas Biswas
        </motion.p>

        <div>
          <motion.p
            className="text-5xl font-black text-neutral-300"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.2 }}
          >
            Building
          </motion.p>

          <motion.div
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.5 }}
          >
            <FlipWords words={words} className="font-bold text-white text-7xl" />
          </motion.div>

          <motion.p
            className="text-4xl font-black text-neutral-300"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.8 }}
          >
            Web Applications
          </motion.p>

          {/* Mobile Resume & Icons */}
          <motion.div
            className="mt-6 flex items-center gap-4"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 2 }}
          >
            <a
              href="/assets/Manas_Biswas_Resume.pdf"
              download
              className="px-6 py-3 text-lg font-medium text-white border border-white/40 rounded-xl backdrop-blur-md bg-white/10 hover:bg-white/20 hover:border-white/60 transition-all duration-300"
            >
              Download Resume
            </a>

            <a
              href="https://github.com/stud-manasbiswas"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-gray-300 transition"
            >
              <Github size={24} />
            </a>

            <a
              href="https://www.linkedin.com/in/manas-biswas214/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-blue-400 transition"
            >
              <Linkedin size={24} />
            </a>

            <a
              href="https://wa.me/9270075267"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-green-400 transition"
            >
              <SiWhatsapp size={24} />
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default HeroText;
