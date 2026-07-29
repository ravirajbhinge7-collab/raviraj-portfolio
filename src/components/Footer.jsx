import { FaGithub, FaLinkedin, FaHeart,FaArrowUp } from "react-icons/fa";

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
            Full Stack Java Developer
          </p>
          
         </div>

        {/* Social Links */}
        <div className="flex gap-4">
          <a
            href="https://github.com/ravirajbhinge7-collab"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full border border-cyan-500/30 bg-white/5 backdrop-blur-md flex items-center justify-center text-white hover:text-cyan-400 hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.5)] hover:-translate-y-1 transition-all duration-300"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/mr-raviraj-bhinge-0b9007416"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full border border-cyan-500/30 bg-white/5 backdrop-blur-md flex items-center justify-center text-white hover:text-cyan-400 hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.5)] hover:-translate-y-1 transition-all duration-300"
          >
            <FaLinkedin />
          </a>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-cyan-500/10 mt-6 pt-6 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} Raviraj Bhinge. All Rights Reserved.

        <div className="mt-2 flex justify-center items-center gap-2">
          Made with <FaHeart className="text-red-500 animate-pulse" /> using React, Tailwind CSS & Spring Boot
        </div>
      </div>
      <a
  href="#home"
  className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-cyan-500 text-black flex items-center justify-center shadow-[0_0_25px_rgba(34,211,238,0.5)] hover:scale-110 transition-all duration-300 z-50"
>
  <FaArrowUp />
</a>
    </footer>
  );
};

export default Footer;