import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-black to-slate-950"></div>

      {/* Glow Effects */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500 rounded-full blur-[150px] opacity-30"></div>

      <div className="absolute bottom-20 right-20 w-72 h-72 bg-cyan-500 rounded-full blur-[150px] opacity-20"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <p className="text-blue-400 text-lg mb-6 mt-12">
              Welcome To My Portfolio
            </p>

           <h1 className="text-6xl lg:text-6xl font-extrabold text-white leading-none mb-4">
              Shravani Bhosale
            </h1>

            <div className="
                inline-flex
                items-center
                gap-2
                px-4
                py-2
                rounded-full
                bg-blue-500/10
                border
                border-blue-500/20
                text-blue-400
                mb-4
                ">
                🚀 Open To Internships & Opportunities
                </div>

               <div className="flex gap-8 mt-5 mb-8">

                    <div>
                        <h2 className="text-4xl font-bold text-white">5+</h2>
                        <p className="text-slate-400">Projects</p>
                    </div>

                    <div className="w-px bg-white/20"></div>

                    <div>
                        <h2 className="text-4xl font-bold text-white">10+</h2>
                        <p className="text-slate-400">Designs</p>
                    </div>

                    <div className="w-px bg-white/20"></div>

                    <div>
                        <h2 className="text-4xl font-bold text-white">1</h2>
                        <p className="text-slate-400">Internship</p>
                    </div>

                    </div>

            <div className="text-2xl lg:text-3xl mt-5 text-slate-300">
              <TypeAnimation
                sequence={[
                  "AI & Data Science Engineer",
                  2000,
                  "Web Developer",
                  2000,
                  "UI/UX Designer",
                  2000,
                ]}
                repeat={Infinity}
              />
            </div>

            <p className="mt-6 text-slate-400 text-lg max-w-xl">
              Passionate about building intelligent applications,
              beautiful user experiences, and scalable web solutions.
              Focused on AI, Full-Stack Development, and Design.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
             <a
  href="/resume/resume.pdf"
  target="_blank"
  rel="noreferrer"
>
  View Resume
</a>

              

           
            </div>
          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="flex justify-center"
          >
            <div
                    className="
                    bg-gradient-to-b
                    from-white/10
                    to-white/5
                    backdrop-blur-2xl
                    p-6
                    rounded-[36px]
                    border border-white/10
                    shadow-[0_0_60px_rgba(59,130,246,0.25)]
                    "
                    >
              <img
                src="/profile.jpeg"
                alt="Profile"
                className="w-[280px] h-[280px] object-cover rounded-3xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;