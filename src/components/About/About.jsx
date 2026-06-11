import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
      className="py-28 px-6 bg-gradient-to-b from-slate-950 to-black"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-blue-400 text-lg mb-3">
            Get To Know Me
          </p>

          <h2 className="text-5xl font-bold text-white">
            About Me
          </h2>
        </motion.div>

        {/* Content */}

        <div className="grid lg:grid-cols-2 gap-14">

          {/* Left Card */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="
            bg-white/5
            backdrop-blur-xl
            border
            border-white/10
            rounded-3xl
            p-8
            "
          >
            <h3 className="text-3xl font-semibold text-white mb-6">
             Introduction
            </h3>

            <p className="text-slate-400 leading-8">
              I am an AI & Data Science Engineering student
              passionate about creating intelligent software,
              modern web applications, and user-centered designs.

              My interests lie in Artificial Intelligence,
              Full Stack Development, UI/UX Design, and
              solving real-world problems using technology.
            </p>

            <div className="mt-8">
              <h4 className="text-xl text-white mb-4">
                Career Goal
              </h4>

              <p className="text-slate-400">
                To become a highly skilled Software Engineer
                and AI Developer capable of building products
                that impact millions of users worldwide.
              </p>
            </div>
          </motion.div>

          {/* Right Card */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="
            bg-white/5
            backdrop-blur-xl
            border
            border-white/10
            rounded-3xl
            p-8
            "
          >
            <h3 className="text-3xl font-semibold text-white mb-8">
              Quick Overview
            </h3>

            <div className="space-y-5">

              <div>
                <span className="text-blue-400">
                  🎓 Education
                </span>

                <p className="text-slate-300">
                  Diploma in Computer Science<br></br>
                  - Government Polytechnic, Solapur
                </p>
              </div>

              <div>
                <span className="text-blue-400">
                  💻 Specialization
                </span>

                <p className="text-slate-300">
                  Web Development, Designs
                </p>
              </div>

              <div>
                <span className="text-blue-400">
                  🎨 Interests
                </span>

                <p className="text-slate-300">
                  UI/UX Design, Web Development,
                  Artificial Intelligence
                </p>
              </div>

              <div>
                <span className="text-blue-400">
                  🌍 Location
                </span>

                <p className="text-slate-300">
                  Maharashtra, India
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;