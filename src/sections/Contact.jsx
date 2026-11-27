import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send } from "lucide-react";
import emailjs from "@emailjs/browser";

function Contact() {
  const form = useRef();

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus("");

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );

      setStatus("success");
      form.current.reset();
    } catch (error) {
      console.error("Email sending failed:", error);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-[#6D5BD0]">
            LET'S CONNECT
          </p>

          <h2 className="section-title">Get In Touch</h2>

          <p className="section-description mx-auto mt-4">
            Have an opportunity or a project in mind? I'd love to hear from you.
            Let's connect and discuss how we can work together.
          </p>
        </motion.div>

        <div className="grid gap-10 md:grid-cols-2">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="mb-4 text-2xl font-bold text-[#1F1B2E]">
              Let's talk about your next opportunity.
            </h3>

            <p className="mb-8 leading-7 text-[#6B6880]">
              I'm interested in Full-Stack Developer opportunities and
              collaborations. Feel free to reach out.
            </p>

            <div className="space-y-6">
              <a
                href="mailto:danishfiroz98@gmail.com"
                className="flex items-center gap-4"
              >
                <div className="rounded-xl bg-[#EDE9FB] p-4 text-[#6D5BD0]">
                  <Mail size={22} />
                </div>
                <div>
                  <p className="text-sm text-[#6B6880]">Email</p>
                  <p className="font-semibold text-[#1F1B2E]">
                    danishfiroz98@gmail.com
                  </p>
                </div>
              </a>

              <a
                href="https://linkedin.com/in/mddanishalam98"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4"
              >
                <div className="rounded-xl bg-[#EDE9FB] p-4 text-[#6D5BD0]">
                  <span className="text-lg font-bold">in</span>
                </div>
                <div>
                  <p className="text-sm text-[#6B6880]">LinkedIn</p>
                  <p className="font-semibold text-[#1F1B2E]">
                    Connect with me
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-[#EDE9FB] p-4 text-[#6D5BD0]">
                  <MapPin size={22} />
                </div>
                <div>
                  <p className="text-sm text-[#6B6880]">Location</p>
                  <p className="font-semibold text-[#1F1B2E]">
                    Bhubaneswar, Odisha, India
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-[#E7E3DC] bg-white p-7"
          >
            <form ref={form} onSubmit={sendEmail} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#1F1B2E]">
                  Your Name
                </label>
                <input
                  type="text"
                  name="from_name"
                  placeholder="Enter your name"
                  required
                  className="w-full rounded-xl border border-[#E7E3DC] bg-[#FAF8F5] px-4 py-3 outline-none transition focus:border-[#6D5BD0]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#1F1B2E]">
                  Your Email
                </label>
                <input
                  type="email"
                  name="from_email"
                  placeholder="Enter your email"
                  required
                  className="w-full rounded-xl border border-[#E7E3DC] bg-[#FAF8F5] px-4 py-3 outline-none transition focus:border-[#6D5BD0]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#1F1B2E]">
                  Message
                </label>
                <textarea
                  name="message"
                  rows="5"
                  placeholder="Write your message..."
                  required
                  className="w-full resize-none rounded-xl border border-[#E7E3DC] bg-[#FAF8F5] px-4 py-3 outline-none transition focus:border-[#6D5BD0]"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#6D5BD0] px-6 py-3 font-semibold text-white transition hover:bg-[#5946BD] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Message"}
                <Send size={17} />
              </button>

              {status === "success" && (
                <p className="text-center text-sm font-medium text-green-600">
                  Message sent successfully! Thank you for contacting me.
                </p>
              )}

              {status === "error" && (
                <p className="text-center text-sm font-medium text-red-600">
                  Failed to send message. Please try again.
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
