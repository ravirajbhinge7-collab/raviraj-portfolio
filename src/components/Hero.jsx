import {
  FaGithub,
  FaLinkedin,
  FaDownload,
} from "react-icons/fa";

import { TypeAnimation } from "react-type-animation";

import profileImg from "../assets/profile.jpg";
import ParticlesBackground from "./ParticlesBackground";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-[#0B1120] text-white flex items-center overflow-hidden"
    >
      {/* Background Particles */}
      <ParticlesBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* Left */}
        <div data-aos="fade-right">

          <p className="text-cyan-400 text-xl mb-2">
            👋 Hello, I'm
          </p>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Raviraj <span className="text-cyan-400">Bhinge</span>
          </h1>

          {/* Typing Animation */}
          <h2 className="text-2xl mt-5 font-semibold text-cyan-300">
            <TypeAnimation
              sequence={[
                "Full Stack Java Developer",
                2000,
                "MERN Stack Developer",
                2000,
                "React.js Developer",
                2000,
                "Spring Boot Developer",
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </h2>

          <p className="mt-6 text-gray-400 leading-8 max-w-lg">
            Passionate about building modern, scalable and responsive web
            applications using Java, Spring Boot, React.js, Node.js,
            Express.js, MySQL and MongoDB. I enjoy transforming ideas into
            real-world software solutions with clean and efficient code.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-8">

            <a
              href="#contact"
              className="bg-cyan-500 px-6 py-3 rounded-xl text-black font-semibold hover:bg-cyan-400 hover:scale-105 transition duration-300"
            >
              Hire Me
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-cyan-500 px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-cyan-500 hover:text-black transition duration-300"
            >
              <FaDownload />
              Download Resume
            </a>

          </div>

          {/* Social Icons */}
          <div className="flex gap-6 mt-8 text-3xl">

            <a
              href="https://github.com/ravirajbhinge7-collab"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 hover:scale-110 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/mr-raviraj-bhinge-0b9007416"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 hover:scale-110 transition"
            >
              <FaLinkedin />
            </a>

          </div>

        </div>

        {/* Right */}
        <div
          data-aos="fade-left"
          className="flex justify-center"
        >

          <div className="relative">

            <div className="absolute inset-0 bg-cyan-500 blur-3xl opacity-20 rounded-full"></div>

            <img
              src={profileImg}
              alt="Raviraj Bhinge"
              className="relative w-80 h-80 md:w-96 md:h-96 rounded-full object-cover border-4 border-cyan-400 shadow-[0_0_50px_rgba(34,211,238,0.5)]"
            />

          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;
