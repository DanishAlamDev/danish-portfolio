
import { motion } from "framer-motion";

import {
  FaReact,
  FaJs,
  FaNodeJs,
  FaServer,
  FaDatabase,
  FaCode,
  FaLightbulb,
} from "react-icons/fa";

const technicalFocus = [
  { name: "React.js", icon: FaReact, color: "#61DAFB" },
  { name: "JavaScript", icon: FaJs, color: "#F7DF1E" },
  { name: "Node.js", icon: FaNodeJs, color: "#339933" },
  { name: "Express.js", icon: FaServer, color: "#333333" },
  { name: "MySQL", icon: FaDatabase, color: "#4479A1" },
  { name: "Redis", icon: FaDatabase, color: "#DC382D" },
  { name: "REST APIs", icon: FaCode, color: "#6D5BD0" },
  { name: "Problem Solving", icon: FaLightbulb, color: "#E5A000" },
];

function About() {
  return (
    <section id="about" className="section">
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
            GET TO KNOW ME
          </p>

          <h2 className="section-title">
            About Me
          </h2>

          <p className="section-description mx-auto mt-4">
            A little introduction about my journey, experience,
            and passion for technology.
          </p>
        </motion.div>

        {/* About Content */}
        <div className="grid items-center gap-12 md:grid-cols-2">

          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="mb-5 text-2xl font-bold text-[#1F1B2E]">
              Building solutions through code and creativity.
            </h3>

            <p className="mb-5 leading-8 text-[#6B6880]">
              I'm MD Danish Alam, a Full-Stack Developer with
              experience in developing and maintaining web
              applications. I enjoy turning ideas into practical,
              user-friendly digital solutions.
            </p>

            <p className="leading-8 text-[#6B6880]">
              Currently, I work at KIMS Hospital, where I contribute
              to healthcare application development and provide
              technical support. My work involves building
              applications, integrating APIs, managing databases,
              and solving real-world technical problems.
            </p>
          </motion.div>

          {/* Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-5"
          >
            {/* Experience Card */}
            <div className="rounded-2xl border border-[#E7E3DC] bg-white p-7">
              <h3 className="mb-2 text-4xl font-bold text-[#6D5BD0]">
                2+
              </h3>
              <p className="font-medium text-[#1F1B2E]">
                Years of Experience
              </p>
            </div>

            {/* Users Card */}
            <div className="rounded-2xl border border-[#E7E3DC] bg-white p-7">
              <h3 className="mb-2 text-4xl font-bold text-[#6D5BD0]">
                50+
              </h3>
              <p className="font-medium text-[#1F1B2E]">
                Application Users
              </p>
            </div>

            {/* Technical Focus Card */}
            <div className="col-span-2 rounded-2xl border border-[#E7E3DC] bg-white p-7">
              <h3 className="mb-5 text-xl font-bold text-[#1F1B2E]">
                My Technical Focus
              </h3>

              <div className="flex flex-wrap gap-3">
                {technicalFocus.map((skill) => {
                  const Icon = skill.icon;

                  return (
                    <motion.span
                      key={skill.name}
                      whileHover={{ y: -3, scale: 1.03 }}
                      transition={{ duration: 0.2 }}
                      className="inline-flex items-center gap-2 rounded-full border border-[#E7E3DC] bg-white px-3.5 py-2 text-sm font-medium text-[#1F1B2E] shadow-sm transition hover:border-[#A99BE8] hover:shadow-md"
                    >
                      <Icon
                        size={17}
                        color={skill.color}
                        className="shrink-0"
                      />

                      {skill.name}
                    </motion.span>
                  );
                })}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default About;
