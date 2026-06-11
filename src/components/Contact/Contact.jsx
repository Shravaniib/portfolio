import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaFileDownload,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-28 px-6 bg-gradient-to-b from-slate-950 to-black"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}

        <div className="text-center mb-20">
          <p className="text-blue-400 text-lg mb-3">
            Get In Touch
          </p>

          <h2 className="text-5xl font-bold text-white">
            Contact Me
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="
            bg-white/5
            backdrop-blur-xl
            border border-white/10
            rounded-3xl
            p-8
            "
          >
            <h3 className="text-3xl font-bold text-white mb-8">
              Let's Connect
            </h3>

            <div className="space-y-6">

              <a
                href="mailto:youremail@gmail.com"
                className="flex items-center gap-4 text-slate-300"
              >
                <FaEnvelope className="text-blue-400 text-xl" />
                shravanibhosale373@gmail.com
              </a>

              <a
                href="https://github.com/Shravaniib"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 text-slate-300"
              >
                <FaGithub className="text-blue-400 text-xl" />
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/shravani-bhosale-9a8437314/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 text-slate-300"
              >
                <FaLinkedin className="text-blue-400 text-xl" />
                LinkedIn
              </a>

              <a
                href="/resume/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="
                inline-flex
                items-center
                gap-3
                mt-4
                px-5
                py-3
                rounded-xl
                bg-blue-600
                text-white
                hover:bg-blue-700
                transition
                "
              >
                <FaFileDownload />
                Download Resume
              </a>

            </div>
          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="
            bg-white/5
            backdrop-blur-xl
            border border-white/10
            rounded-3xl
            p-8
            "
          >
            <form className="space-y-5">

              <input
                type="text"
                placeholder="Your Name"
                className="
                w-full
                p-4
                rounded-xl
                bg-slate-900
                text-white
                outline-none
                "
              />

              <input
                type="email"
                placeholder="Your Email"
                className="
                w-full
                p-4
                rounded-xl
                bg-slate-900
                text-white
                outline-none
                "
              />

              <textarea
                rows="6"
                placeholder="Your Message"
                className="
                w-full
                p-4
                rounded-xl
                bg-slate-900
                text-white
                outline-none
                "
              />

              <button
                type="submit"
                className="
                px-6
                py-3
                rounded-xl
                bg-blue-600
                text-white
                hover:bg-blue-700
                transition
                "
              >
                Send Message
              </button>

            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Contact;