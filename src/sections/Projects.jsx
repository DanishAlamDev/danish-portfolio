
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import {
  FaReact,
  FaJs,
  FaNodeJs,
  FaDatabase,
  FaCode,
  FaKey,
  FaCss3Alt,
  FaGithub,
  FaServer,
  FaBolt,
} from "react-icons/fa";

const technologyIcons = {
  "React.js": { icon: FaReact, color: "#61DAFB" },
  "Node.js": { icon: FaNodeJs, color: "#339933" },
  "Express.js": { icon: FaServer, color: "#333333" },
  MySQL: { icon: FaDatabase, color: "#4479A1" },
  Redis: { icon: FaBolt, color: "#DC382D" },
  JWT: { icon: FaKey, color: "#D69E36" },
  JavaScript: { icon: FaJs, color: "#F7DF1E" },
  "REST APIs": { icon: FaCode, color: "#6D5BD0" },
  CSS: { icon: FaCss3Alt, color: "#1572B6" },
};

const projects = [
  {
    number: "01",
    title: "Radiology Report Management System",
    description:
      "A healthcare application that helps radiology staff search, filter, view and download patient reports. Built REST APIs for efficient communication between the frontend and database.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MySQL",
      "Redis",
      "JWT",
    ],
    category: "Full-Stack Development",
  },
  {
    number: "02",
    title: "Student Management Application",
    description:
      "A full-stack CRUD application to manage student records, including adding, viewing, updating and deleting student information with a MySQL database.",
    technologies: ["React.js", "Node.js", "Express.js", "MySQL"],
    category: "Full-Stack Development",
  },
  {
    number: "03",
    title: "News Application",
    description:
      "A responsive news application that fetches news through REST APIs and allows users to explore articles with category-based filtering.",
    technologies: ["React.js", "JavaScript", "REST APIs", "CSS"],
    category: "Frontend Development",
  },
];

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-[#6D5BD0]">
            WHAT I'VE BUILT
          </p>

          <h2 className="section-title">
            Featured Projects
          </h2>

          <p className="section-description mx-auto mt-4">
            A selection of projects showcasing my experience in building modern
            web applications.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="flex flex-col rounded-2xl border border-[#E7E3DC] bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-[#A99BE8]"
            >

              {/* Project Number and Category */}
              <div className="mb-6 flex items-center justify-between">
                <span className="text-3xl font-bold text-[#A99BE8]">
                  {project.number}
                </span>

                <span className="rounded-full bg-[#EDE9FB] px-3 py-1 text-xs font-medium text-[#6D5BD0]">
                  {project.category}
                </span>
              </div>

              {/* Project Title */}
              <h3 className="mb-4 text-xl font-bold text-[#1F1B2E]">
                {project.title}
              </h3>

              {/* Project Description */}
              <p className="mb-6 flex-grow text-sm leading-7 text-[#6B6880]">
                {project.description}
              </p>

              {/* Technologies with Logos */}
              <div className="mb-6 flex flex-wrap gap-2">
                {project.technologies.map((technology) => {
                  const Icon =
                    technologyIcons[technology]?.icon || FaCode;

                  const iconColor =
                    technologyIcons[technology]?.color || "#6D5BD0";

                  return (
                    <motion.span
                      key={technology}
                      whileHover={{ y: -2 }}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#E7E3DC] bg-white px-3 py-1.5 text-xs font-medium text-[#6B6880] transition hover:border-[#A99BE8]"
                    >
                      <Icon size={15} color={iconColor} />
                      {technology}
                    </motion.span>
                  );
                })}
              </div>

              {/* Project Links */}
              <div className="flex items-center gap-5 border-t border-[#E7E3DC] pt-5">
                <a
                  href="https://github.com/DanishAlamDev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm font-semibold text-[#1F1B2E] transition hover:text-[#6D5BD0]"
                >
                  <FaGithub size={19} />
                  GitHub
                  <ArrowUpRight size={15} />
                </a>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;
