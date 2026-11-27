import { motion } from "framer-motion";

const experiences = [
  {
    role: "IT Engineer",
    company: "KIMS Hospital",
    location: "Bhubaneswar, Odisha",
    duration: "March 2025 – Present",
    type: "Full-time",
    points: [
      "Develop and maintain full-stack healthcare applications using React.js, Node.js, Express.js and MySQL.",
      "Built a Radiology Report Management System used by 50+ users across 10 departments.",
      "Implemented JWT authentication, Role-Based Access Control (RBAC) and Redis-based token blocklisting and caching.",
      "Optimized critical API response time from 5 seconds to 0.03 seconds using SQL optimization, pagination and caching.",
      "Developed microservices and handled production troubleshooting, root cause analysis and application monitoring.",
      "Provide technical support for hospital systems, including LIS, RIS/PACS and database-related issues.",
    ],
  },
  {
    role: "IT Executive Intern",
    company: "KIMS Hospital",
    location: "Bhubaneswar, Odisha",
    duration: "September 2024 – March 2025",
    type: "Internship",
    points: [
      "Worked on SQL queries, database management and backend application fixes.",
      "Provided technical support for PACS/RIS applications and resolved user issues.",
      "Worked with Mirth Connect (HL7) to re-push missing radiology records.",
      "Assisted hospital departments with application troubleshooting and technical support.",
    ],
  },
];

function Experience() {
  return (
    <section id="experience" className="section">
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
            MY PROFESSIONAL JOURNEY
          </p>

          <h2 className="section-title">Work Experience</h2>

          <p className="section-description mx-auto mt-4">
            My professional journey, responsibilities, and contributions to
            real-world applications.
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <div className="relative mx-auto max-w-4xl">
          {/* Timeline Line */}
          <div className="absolute bottom-0 left-[9px] top-2 w-0.5 bg-[#E7E3DC] md:left-1/2 md:-translate-x-1/2" />

          {experiences.map((experience, index) => (
            <motion.div
              key={experience.role}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`relative mb-12 pl-10 md:w-1/2 md:pl-0 ${
                index % 2 === 0 ? "md:mr-auto md:pr-12" : "md:ml-auto md:pl-12"
              }`}
            >
              {/* Timeline Dot */}
              <div
                className={`absolute left-0 top-7 z-10 h-5 w-5 rounded-full border-4 border-[#6D5BD0] bg-white ${
                  index % 2 === 0
                    ? "md:left-auto md:right-[-10px]"
                    : "md:left-[-10px] md:right-auto"
                }`}
              />

              {/* Experience Card */}
              <div className="rounded-2xl border border-[#E7E3DC] bg-white p-7 transition hover:border-[#A99BE8]">
                {/* Job Type and Duration */}
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full bg-[#EDE9FB] px-4 py-2 text-sm font-semibold text-[#6D5BD0]">
                    {experience.type}
                  </span>

                  <span className="text-sm font-medium text-[#6B6880]">
                    {experience.duration}
                  </span>
                </div>

                {/* Job Details */}
                <h3 className="text-2xl font-bold text-[#1F1B2E]">
                  {experience.role}
                </h3>

                <p className="mt-2 font-semibold text-[#6D5BD0]">
                  {experience.company}
                </p>

                <p className="mt-1 text-sm text-[#6B6880]">
                  {experience.location}
                </p>

                <div className="my-5 h-px bg-[#E7E3DC]" />

                {/* Responsibilities */}
                <ul className="space-y-3">
                  {experience.points.map((point, pointIndex) => (
                    <li
                      key={pointIndex}
                      className="flex gap-3 text-sm leading-7 text-[#6B6880]"
                    >
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#6D5BD0]" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
