
import { motion } from "framer-motion";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaCode,
  FaExchangeAlt,
  FaRoute,
  FaNodeJs,
  FaServer,
  FaCubes,
  FaDatabase,
  FaKey,
  FaGitAlt,
  FaGithub,
  FaPaperPlane,
  FaHospital,
  FaShieldAlt,
  FaProjectDiagram,
  FaCube,
  FaLightbulb,
  FaSitemap,
} from "react-icons/fa";

// Technology icons and brand colors
const skillIcons = {
  HTML5: { icon: FaHtml5, color: "#E34F26" },
  CSS3: { icon: FaCss3Alt, color: "#1572B6" },
  JavaScript: { icon: FaJs, color: "#F7DF1E" },
  "React.js": { icon: FaReact, color: "#61DAFB" },
  "Tailwind CSS": { icon: FaCode, color: "#06B6D4" },
  Axios: { icon: FaExchangeAlt, color: "#671DDF" },
  "React Router": { icon: FaRoute, color: "#CA4245" },

  "Node.js": { icon: FaNodeJs, color: "#339933" },
  "Express.js": { icon: FaServer, color: "#333333" },
  "REST APIs": { icon: FaCode, color: "#6D5BD0" },
  Microservices: { icon: FaCubes, color: "#6D5BD0" },
  "CRUD Operations": { icon: FaDatabase, color: "#4479A1" },
  "JWT Authentication": { icon: FaKey, color: "#D69E36" },

  MySQL: { icon: FaDatabase, color: "#4479A1" },
  SQL: { icon: FaDatabase, color: "#4479A1" },
  Redis: { icon: FaDatabase, color: "#DC382D" },
  "Query Optimization": { icon: FaCode, color: "#6D5BD0" },
  "Database Design": { icon: FaDatabase, color: "#4479A1" },

  JWT: { icon: FaKey, color: "#D69E36" },
  RBAC: { icon: FaShieldAlt, color: "#6D5BD0" },
  Git: { icon: FaGitAlt, color: "#F05032" },
  GitHub: { icon: FaGithub, color: "#181717" },
  Postman: { icon: FaPaperPlane, color: "#FF6C37" },
  "VS Code": { icon: FaCode, color: "#007ACC" },
  "Mirth Connect": { icon: FaHospital, color: "#6D5BD0" },

  "Data Structures & Algorithms": {
    icon: FaProjectDiagram,
    color: "#6D5BD0",
  },
  OOP: { icon: FaCube, color: "#6D5BD0" },
  DBMS: { icon: FaDatabase, color: "#4479A1" },
  "Problem Solving": { icon: FaLightbulb, color: "#E5A000" },
  "System Design Basics": { icon: FaSitemap, color: "#6D5BD0" },
};

const skillCategories = [
  {
    title: "Frontend Development",
    description: "Building responsive and interactive user interfaces.",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Tailwind CSS",
      "Axios",
      "React Router",
    ],
  },
  {
    title: "Backend Development",
    description: "Developing APIs and scalable server-side applications.",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Microservices",
      "CRUD Operations",
      "JWT Authentication",
    ],
  },
  {
    title: "Database & Caching",
    description: "Managing data and improving application performance.",
    skills: [
      "MySQL",
      "SQL",
      "Redis",
      "Query Optimization",
      "Database Design",
    ],
  },
  {
    title: "Security & Tools",
    description: "Securing applications and managing development workflows.",
    skills: [
      "JWT",
      "RBAC",
      "Git",
      "GitHub",
      "Postman",
      "VS Code",
      "Mirth Connect",
    ],
  },
  {
    title: "Computer Science",
    description: "Strong fundamentals for solving technical problems.",
    skills: [
      "Data Structures & Algorithms",
      "OOP",
      "DBMS",
      "Problem Solving",
      "System Design Basics",
    ],
  },
];

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="mb-3 font-semibold text-[#6D5BD0]">
            WHAT I WORK WITH
          </p>

          <h2 className="section-title">
            Technical Skills
          </h2>

          <p className="section-description mx-auto mt-4">
            Technologies, tools, and concepts I use to build
            reliable and scalable applications.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              className="rounded-2xl border border-[#E7E3DC] bg-white p-7 transition hover:border-[#A99BE8]"
            >
              <h3 className="mb-3 text-xl font-bold text-[#1F1B2E]">
                {category.title}
              </h3>

              <p className="mb-6 text-sm leading-6 text-[#6B6880]">
                {category.description}
              </p>

              {/* Skills with Icons */}
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => {
                  const Icon = skillIcons[skill].icon;
                  const iconColor = skillIcons[skill].color;

                  return (
                    <motion.span
                      key={skill}
                      whileHover={{ y: -3, scale: 1.03 }}
                      transition={{ duration: 0.2 }}
                      className="inline-flex items-center gap-2 rounded-full border border-[#E7E3DC] bg-white px-3.5 py-2 text-sm font-medium text-[#1F1B2E] shadow-sm transition hover:border-[#A99BE8] hover:shadow-md"
                    >
                      <Icon
                        size={17}
                        color={iconColor}
                        className="shrink-0"
                      />

                      {skill}
                    </motion.span>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;
