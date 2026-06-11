import CountUp from "react-countup";
import { motion } from "framer-motion";

const achievements = [
  {
    number: 1,
    suffix: "",
    title: "Internship Completed",
  },
  {
    number: 5,
    suffix: "+",
    title: "Projects Built",
  },
  {
    number: 10,
    suffix: "+",
    title: "Designs Created",
  },
  {
    number: 1,
    suffix: "",
    title: "AI Seminar Conducted",
  },
  {
    number: 10,
    suffix: "+",
    title: "Technologies Learned",
  },
];

const Achievements = () => {
  return (
    <section
      id="achievements"
      className="py-28 px-6 bg-black"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-20">
          <p className="text-blue-400 text-lg mb-3">
            Highlights
          </p>

          <h2 className="text-5xl font-bold text-white">
            Achievements
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">

          {achievements.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="
              bg-white/5
              backdrop-blur-xl
              border border-white/10
              rounded-3xl
              p-8
              text-center
              hover:border-blue-500/40
              hover:scale-105
              transition-all
              duration-300
              "
            >
              <h3 className="text-5xl font-bold text-blue-400">
  {item.number}
  {item.suffix}
</h3>
              <p className="text-slate-300 mt-4">
                {item.title}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Achievements;