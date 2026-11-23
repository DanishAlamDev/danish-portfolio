import { motion } from "framer-motion";
// import { ArrowRight, Download, Github, Linkedin } from "lucide-react";
import { ArrowRight, Download } from "lucide-react";
function Hero() {
  return (
    <section
      id="home"
      className="container flex min-h-[85vh] items-center py-20"
    >
      <div className="grid w-full items-center gap-12 md:grid-cols-2">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-4 font-semibold text-[#6D5BD0]">HELLO, I'M</p>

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

          <div className="mt-8 flex flex-wrap gap-4">
            {/* <a
              href="#projects"
              className="flex items-center gap-2 rounded-full bg-[#6D5BD0] px-6 py-3 font-semibold text-white transition hover:bg-[#5948BC]"
            >
              View Projects <ArrowRight size={18} />
            </a> */}

            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#6D5BD0] px-6 py-3 font-semibold text-white transition hover:bg-[#5948BC]"
            >
              <span>View Projects</span>
              <ArrowRight size={18} />
            </a>

            {/* <a
              href="/resume.pdf"
              download
              className="flex items-center gap-2 rounded-full border border-[#E7E3DC] px-6 py-3 font-semibold text-[#1F1B2E] transition hover:border-[#6D5BD0] hover:text-[#6D5BD0]"
            >
              <Download size={18} /> Download CV
            </a> */}

            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#E7E3DC] px-6 py-3 font-semibold text-[#1F1B2E] transition hover:border-[#6D5BD0] hover:text-[#6D5BD0]"
            >
              <Download size={18} />
              <span>Download CV</span>
            </a>
          </div>

          <div className="mt-8 flex gap-5">
            <a
              href="https://github.com/DanishAlamDev"
              target="_blank"
              rel="noreferrer"
            >
              {/* <Github
                className="text-[#6B6880] transition hover:text-[#6D5BD0]"
                size={24}
              /> */}

              <span className="text-sm font-bold text-[#6B6880] hover:text-[#6D5BD0]">
                GitHub
              </span>
            </a>

            <a
              href="https://linkedin.com/in/mddanishalam98"
              target="_blank"
              rel="noreferrer"
            >
              {/* <Linkedin
                className="text-[#6B6880] transition hover:text-[#6D5BD0]"
                size={24}
              /> */}

              <span className="text-sm font-bold text-[#6B6880] hover:text-[#6D5BD0]">
                LinkedIn
              </span>
            </a>
          </div>
        </motion.div>

        {/* Right Image Placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="flex justify-center"
        >
          <div className="flex h-72 w-72 items-center justify-center rounded-full border-8 border-[#EDE9FB] bg-white sm:h-96 sm:w-96">
            <span className="text-6xl font-bold text-[#A99BE8]">DA</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
