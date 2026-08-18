import { motion } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
} from "react-icons/fa";

const projects = [

  {
    title: "Task Management Application",
    image: "/projects/portfolio.png",
    url: "http://shravani-task-management-app.s3-website-us-east-1.amazonaws.com/",
    description:
      "A full-stack Task Management System with React frontend, Django REST API backend, MongoDB, and AWS deployment for secure task and user management.",
    tech: ["JavaScript", "React", "Python", "MongoDB","DJango","Docker","AWS"],
   
  },
  {
    title: "AI Voice Assistant",
    image: "/projects/voiceassistant.jpg",
    description:
      "Python-based voice assistant capable of speech recognition, automation and task execution.",
    tech: ["Python", "Speech Recognition", "AI", "TensorFlow"],
   
  },

  {
    title: "Municipal Corporation Website",
    image: "/projects/schoolwebsite.png",
    description:
      "Modern responsive website with interactive cards, animations and real-world deployment.",
    tech: ["HTML", "CSS", "JavaScript"],
    
  },

  
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-28 px-6 bg-black"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-20">
          <p className="text-blue-400 text-lg mb-3">
            My Work
          </p>

          <h2 className="text-5xl font-bold text-white">
            Featured Projects
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 50,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
              }}
              className="
              bg-white/5
              backdrop-blur-xl
              border border-white/10
              rounded-3xl
              overflow-hidden
              hover:scale-[1.03]
              hover:border-blue-500/40
              transition-all
              duration-300
              "
            >
              <img
                src={project.image}
                alt={project.title}
                className="
                w-full
                h-56
                object-cover
                "
              />

              <div className="p-6">

                <h3 className="text-2xl font-bold text-white">
                  {project.title}
                </h3>

                <p className="text-slate-400 mt-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-5">

                  {project.tech.map((item, i) => (
                    <span
                      key={i}
                      className="
                      px-3 py-1
                      rounded-full
                      bg-blue-500/10
                      text-blue-400
                      text-sm
                      "
                    >
                      {item}
                    </span>

                    
                  ))}

                </div>
                {project.title === "Task Management Application" && (
  <a
    href={project.url}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-block mt-5 px-4 py-2 rounded-lg bg-blue-500 text-white text-sm font-semibold hover:bg-blue-600 transition"
  >
    View Website ↗
  </a>
)}


                

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Projects;