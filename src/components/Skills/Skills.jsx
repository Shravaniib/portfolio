import { motion } from "framer-motion";

const skills = [
  { name: "Java", level: 85 },
  { name: "Python", level: 80 },
  { name: "JavaScript", level: 75 },

  { name: "HTML", level: 95 },
  { name: "CSS", level: 90 },
  { name: "React", level: 75 },

//   { name: "Node.js", level: 70 },
//   { name: "Express.js", level: 70 },

  { name: "DSA", level: 40 },
  { name: "MySQL", level: 80 },

  { name: "Git", level: 50 },
  { name: "GitHub", level: 50 },
  { name: "Figma", level: 95 },
  { name: "Vercel", level: 40 },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-28 px-6 bg-gradient-to-b from-black to-slate-950"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-20">
          <p className="text-blue-400 text-lg mb-3">
            Technical Expertise
          </p>

          <h2 className="text-5xl font-bold text-white">
            Skills & Technologies
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">

          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="
              bg-white/5
              backdrop-blur-xl
              border border-white/10
              rounded-3xl
              p-4
              "
            >
              <div className="flex justify-between mb-3">

                <span className="text-white font-medium">
                  {skill.name}
                </span>

                <span className="text-blue-400">
                  {skill.level}%
                </span>

              </div>

              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">

                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{
                    width: `${skill.level}%`,
                  }}
                  transition={{
                    duration: 1.5,
                  }}
                  viewport={{ once: true }}
                  className="
                  h-full
                  bg-gradient-to-r
                  from-blue-500
                  to-cyan-400
                  rounded-full
                  "
                />

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Skills;