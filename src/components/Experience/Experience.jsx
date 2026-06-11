import { motion } from "framer-motion";

const experiences = [
  {
    title: "SMC Internship",
    year: "2025",
    description:
      "Worked on website development, UI improvements, responsive layouts, and collaborated on real-world projects.",
    photo: "/experience/smc-photo.jpeg",
    pdf: "/experience/ITR_certificate.pdf",
  },
  {
    title: "AI Tools Seminar at SMC",
    year: "2025",
    description:
      "Conducted seminar on AI productivity tools, Gamma AI, workflow automation, and modern AI applications.",
    photo: "/experience/seminar-photo.jpg",
   
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-28 px-6 bg-black"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-20">
          <p className="text-blue-400 text-lg mb-3">
            My Journey
          </p>

          <h2 className="text-5xl font-bold text-white">
            Experience
          </h2>
        </div>

        <div className="relative">

          {/* Vertical Line */}

          <div className="absolute left-4 top-0 h-full w-1 bg-blue-500/30"></div>

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative pl-16 mb-12"
            >
              {/* Circle */}

              <div className="absolute left-0 w-8 h-8 rounded-full bg-blue-500 border-4 border-slate-950"></div>

              {/* Card */}

              <div
                className="
                bg-white/5
                backdrop-blur-xl
                border
                border-white/10
                rounded-3xl
                p-8
                hover:border-blue-500/40
                hover:scale-[1.02]
                transition-all
                duration-300
                "
              >
                <span className="text-blue-400">
                  {exp.year}
                </span>

                <h3 className="text-2xl font-bold text-white mt-2">
                  {exp.title}
                </h3>

                <p className="text-slate-400 mt-4 leading-7">
                  {exp.description}
                </p>
                <div className="flex gap-4 mt-6">

  <a
    href={exp.photo}
    target="_blank"
    rel="noopener noreferrer"
    className="
    px-4 py-2
    rounded-xl
    bg-blue-600
    text-white
    hover:bg-blue-700
    transition
    "
  >
    View Photo
  </a>

  {exp.pdf && (
  <a
    href={exp.pdf}
    target="_blank"
    rel="noopener noreferrer"
    className="
    px-4 py-2
    rounded-xl
    border border-blue-500
    text-white
    hover:bg-blue-500
    transition
    "
  >
    View Certificate
  </a>
)}

</div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;