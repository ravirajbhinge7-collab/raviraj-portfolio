import {
  FaGithub,
  FaLinkedin,
  FaDownload,
} from "react-icons/fa";

import { TypeAnimation } from "react-type-animation";

import profileImg from "../assets/profile.jpg";

import AnimatedBackground from "./AnimatedBackground";
import FloatingTech from "./FloatingTech";
import AvailabilityBadge from "./AvailabilityBadge";
import HeroStats from "./HeroStats";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#0B1120] text-white flex items-center"
    >
      {/* Background */}
      <AnimatedBackground />

      <div
        className="
          relative
          z-10
          max-w-7xl
          mx-auto
          px-6
          py-24
          grid
          lg:grid-cols-2
          gap-20
          items-center
        "
      >
        {/* Left Side */}
        <div data-aos="fade-right">
          <AvailabilityBadge />

          <p className="mt-6 text-cyan-400 text-lg">
            👋 Hello, I'm
          </p>

          <h1 className="mt-3 text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
            Raviraj <span className="text-cyan-400">Bhinge</span>
          </h1>

          <h2 className="mt-6 text-3xl lg:text-4xl font-bold text-cyan-300 h-14 flex items-center">
            <TypeAnimation
              sequence={[
                "Full Stack Java Developer",
                2000,
                "Spring Boot Developer",
                2000,
                "React Developer",
                2000,
                "MERN Stack Developer",
                2000,
              ]}
              speed={50}
              repeat={Infinity}
            />
          </h2>

          <p className="mt-8 max-w-2xl text-lg leading-9 text-gray-300">
            Passionate{" "}
            <span className="text-cyan-400 font-semibold">
              Full Stack Java Developer
            </span>{" "}
            focused on building modern, scalable and responsive web
            applications using{" "}
            <span className="text-white">Java</span>,{" "}
            <span className="text-white">Spring Boot</span>,{" "}
            <span className="text-white">React.js</span>,{" "}
            <span className="text-white">Node.js</span>,{" "}
            <span className="text-white">MySQL</span> and{" "}
            <span className="text-white">MongoDB</span>.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-5 mt-10">
            <a
              href="#contact"
              className="px-8 py-4 rounded-xl bg-cyan-500 text-black font-semibold shadow-[0_0_25px_rgba(34,211,238,0.45)] hover:bg-cyan-400 hover:scale-105 transition-all duration-300"
            >
              Hire Me
            </a>

            <a
              href="/resume.pdf.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-xl border border-cyan-500/70 bg-white/5 backdrop-blur-md flex items-center gap-3 hover:bg-cyan-500 hover:text-black hover:border-cyan-400 hover:-translate-y-1 hover:scale-105 transition-all duration-300"
            >
              <FaDownload />
              Resume
            </a>
          </div>

          {/* Hero Stats */}
          <div className="mt-12">
            <HeroStats />
          </div>

          {/* Social Icons */}
          <div className="flex gap-5 mt-10">
            <a
              href="https://github.com/ravirajbhinge7-collab"
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 rounded-full border border-cyan-500/30 bg-white/5 backdrop-blur-md flex items-center justify-center text-white hover:text-cyan-400 hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.6)] hover:-translate-y-1 transition-all duration-300"
            >
              <FaGithub size={24} />
            </a>

            <a
              href="https://www.linkedin.com/in/mr-raviraj-bhinge-0b9007416"
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 rounded-full border border-cyan-500/30 bg-white/5 backdrop-blur-md flex items-center justify-center text-white hover:text-cyan-400 hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.6)] hover:-translate-y-1 transition-all duration-300"
            >
              <FaLinkedin size={24} />
            </a>
          </div>
        </div>

        {/* Right Side */}
        <div
          data-aos="fade-left"
          className="flex justify-center items-center"
        >
          <div className="relative w-[520px] h-[520px] flex items-center justify-center">

            {/* Glow */}
            <div className="absolute w-[460px] h-[460px] rounded-full bg-cyan-500/20 blur-3xl animate-pulse"></div>

            {/* Gradient Ring */}
            <div
              className="absolute w-[420px] h-[420px] rounded-full animate-spin"
              style={{
                animationDuration: "20s",
                background:
                  "conic-gradient(#06b6d4,#3b82f6,#8b5cf6,#06b6d4)",
                padding: "4px",
              }}
            >
              <div className="w-full h-full rounded-full bg-[#0B1120]"></div>
            </div>

            {/* Floating Icons */}
            <FloatingTech />

            {/* Profile Image */}
            <img
              src={profileImg}
              alt="Raviraj Bhinge"
              className="
                relative
                z-20
                w-80
                h-80
                md:w-96
                md:h-96
                rounded-full
                object-cover
                border-4
                border-cyan-400
                shadow-[0_0_70px_rgba(34,211,238,0.6)]
                hover:scale-105
                transition-all
                duration-500
              "
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;