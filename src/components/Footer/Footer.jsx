import { FaGithub, FaLinkedin, FaHeart } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/10 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          <div>
            <h2 className="text-2xl font-bold text-white">
              Shravani<span className="text-blue-400">.</span>
            </h2>

            <p className="text-slate-400 mt-2">
              AI & Data Science Engineer | Developer | Designer
            </p>
          </div>

          <div className="flex gap-6 text-2xl">

            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noreferrer"
              className="text-white hover:text-blue-400 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              rel="noreferrer"
              className="text-white hover:text-blue-400 transition"
            >
              <FaLinkedin />
            </a>

          </div>

        </div>

        <div className="mt-8 pt-6 border-t border-white/10 text-center text-slate-500">

          <p className="flex items-center justify-center gap-2">
            Built with React & Tailwind
            <FaHeart className="text-red-500" />
          </p>

          <p className="mt-2">
            © 2026 Shravani Bhosale. All Rights Reserved.
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;