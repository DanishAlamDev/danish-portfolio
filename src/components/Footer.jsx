function Footer() {
  return (
    <footer className="border-t border-[#E7E3DC] bg-white">
      <div className="container py-10">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <h2 className="text-xl font-bold text-[#1F1B2E]">
              MD Danish Alam<span className="text-[#6D5BD0]">.</span>
            </h2>
            <p className="mt-1 text-sm text-[#6B6880]">Full-Stack Developer</p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm font-medium text-[#6B6880]">
            <a href="#home" className="transition hover:text-[#6D5BD0]">
              Home
            </a>
            <a href="#about" className="transition hover:text-[#6D5BD0]">
              About
            </a>
            <a href="#skills" className="transition hover:text-[#6D5BD0]">
              Skills
            </a>
            <a href="#experience" className="transition hover:text-[#6D5BD0]">
              Experience
            </a>
            <a href="#projects" className="transition hover:text-[#6D5BD0]">
              Projects
            </a>
            <a href="#contact" className="transition hover:text-[#6D5BD0]">
              Contact
            </a>
          </div>

          <div className="flex gap-5 text-sm font-semibold">
            <a
              href="https://github.com/DanishAlamDev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1F1B2E] transition hover:text-[#6D5BD0]"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com/in/mddanishalam98"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1F1B2E] transition hover:text-[#6D5BD0]"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-[#E7E3DC] pt-6 text-center">
          <p className="text-sm text-[#6B6880]">
            © {new Date().getFullYear()} MD Danish Alam. All rights reserved.
          </p>
          <p className="mt-2 text-xs text-[#A09AAE]">
            Designed & Built with React.js and Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
