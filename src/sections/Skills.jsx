
import { motion } from "framer-motion";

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
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="rounded-2xl border border-[#E7E3DC] bg-white p-7 transition hover:border-[#A99BE8]"
            >
              <h3 className="mb-3 text-xl font-bold text-[#1F1B2E]">
                {category.title}
              </h3>

              <p className="mb-6 text-sm leading-6 text-[#6B6880]">
                {category.description}
              </p>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-[#EDE9FB] px-4 py-2 text-sm font-medium text-[#6D5BD0]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;
