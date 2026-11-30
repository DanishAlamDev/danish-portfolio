
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
  FaReact,
  FaJs,
  FaNodeJs,
  FaDatabase,
} from "react-icons/fa";

import profileImage from "../assets/profile.jpg";

const technologies = [
  { name: "React.js", icon: FaReact, color: "#61DAFB" },
  { name: "JavaScript", icon: FaJs, color: "#F7DF1E" },
  { name: "Node.js", icon: FaNodeJs, color: "#339933" },
  { name: "MySQL", icon: FaDatabase, color: "#4479A1" },
];

function Hero() {
  return (
    <section
      id="home"
      className="container flex min-h-[70vh] items-center pt-7 pb-12"
    >
      <div className="grid w-full items-center gap-12 md:grid-cols-2">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-4 font-semibold text-[#6D5BD0]">
            HELLO, I'M
          </p>

          <h1 className="text-4xl font-bold leading-tight text-[#1F1B2E] sm:text-5xl lg:text-6xl">
            MD Danish Alam
          </h1>

          <h2 className="mt-4 text-2xl font-semibold text-[#6D5BD0]">
            Full-Stack Developer
          </h2>

          <p className="mt-6 max-w-xl leading-8 text-[#6B6880]">
            I build modern, scalable web applications with React.js, Node.js,
            Express.js and MySQL. Passionate about solving problems and creating
            meaningful digital experiences.
          </p>

          {/* Technology Stack */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {technologies.map((tech) => {
              const Icon = tech.icon;

              return (
                <motion.div
                  key={tech.name}
                  whileHover={{ y: -3 }}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E7E3DC] bg-white px-3 py-2 shadow-sm"
                >
                  <Icon size={18} color={tech.color} />
                  <span className="text-sm font-medium text-[#1F1B2E]">
                    {tech.name}
                  </span>
                </motion.div>
              );
            })}
          </div>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#6D5BD0] font-semibold text-white transition hover:bg-[#5948BC]"
              style={{ padding: "13px 30px" }}
            >
              <span>View Projects</span>
              <ArrowRight size={18} />
            </a>

            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#E7E3DC] font-semibold text-[#1F1B2E] transition hover:border-[#6D5BD0] hover:text-[#6D5BD0]"
              style={{ padding: "13px 30px" }}
            >
              <Download size={18} />
              <span>Download CV</span>
            </a>
          </div>

          {/* Social Links with Logos */}
          <div className="mt-8 flex items-center gap-6">

            <a
              href="https://github.com/DanishAlamDev"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-[#6B6880] transition hover:text-[#6D5BD0]"
            >
              <FaGithub size={21} />
              GitHub
            </a>

            <a
              href="https://linkedin.com/in/mddanishalam98"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-[#6B6880] transition hover:text-[#6D5BD0]"
            >
              <FaLinkedin size={21} />
              LinkedIn
            </a>

          </div>
        </motion.div>

        {/* Right Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="flex justify-center"
        >
          <div className="h-72 w-72 overflow-hidden rounded-full border-8 border-[#EDE9FB] bg-white sm:h-96 sm:w-96">
            <img
              src={profileImage}
              alt="MD Danish Alam - Full-Stack Developer"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;
