import { useState } from "react";
import { motion } from "framer-motion";
import { Code2, Download, Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-[#E7E3DC] bg-[#FAF8F5]/95 backdrop-blur-md">
      <div className="container flex h-20 items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          className="flex items-center gap-2 text-xl font-bold text-[#1F1B2E]"
        >
          <Code2 size={30} className="text-[#6D5BD0]" />
          Danish <span className="text-[#6D5BD0]">Alam</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-[#6B6880] transition-colors hover:text-[#6D5BD0]"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Resume Button */}
        <a
          href="/resume.pdf"
          download
          className="hidden items-center gap-2 rounded-full bg-[#6D5BD0] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#5948BC] md:flex"
          style={{ padding: "6px 7px" }}
        >
          <Download size={17} />
          Download Resume
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-[#1F1B2E] md:hidden"
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X size={27} /> : <Menu size={27} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-[#E7E3DC] bg-white px-6 py-5 md:hidden"
        >
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-medium text-[#1F1B2E] hover:text-[#6D5BD0]"
              >
                {link.name}
              </a>
            ))}

            <a
              href="/resume.pdf"
              download
              className="flex items-center justify-center gap-2 rounded-full bg-[#6D5BD0] px-5 py-3 font-semibold text-white"
            >
              <Download size={17} />
              Download Resume
            </a>
          </div>
        </motion.div>
      )}
    </nav>
  );
}

export default Navbar;
