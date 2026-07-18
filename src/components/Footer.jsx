import { FaGithub, FaLinkedin, FaHeart } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#0B1120] border-t border-cyan-500/20 py-8 text-white">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-5">
        
        {/* Left */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold">
            <span className="text-cyan-400">Raviraj</span>.
          </h2>

          <p className="text-gray-400 mt-2">
            Full Stack MERN Developer
          </p>
        </div>

        {/* Social Links */}
        <div className="flex gap-5 text-2xl">
          <a
            href="https://github.com/ravirajbhinge7-collab"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/mr-raviraj-bhinge-0b9007416"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition"
          >
            <FaLinkedin />
          </a>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-cyan-500/10 mt-6 pt-6 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} Raviraj Bhinge. All Rights Reserved.

        <div className="mt-2 flex justify-center items-center gap-2">
          Made with <FaHeart className="text-red-500" /> using React & Tailwind CSS
        </div>
      </div>
    </footer>
  );
};

export default Footer;