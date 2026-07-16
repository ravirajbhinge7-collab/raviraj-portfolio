import { FaGithub, FaLinkedin } from "react-icons/fa";
import profileImg from "../assets/profile.jpg";
const Hero = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center bg-[#0B1120] text-white px-6">
     
<img
  src={profileImg}
  alt="Raviraj Bhinge"
  className="w-44 h-44 rounded-full border-4 border-cyan-400 shadow-xl object-cover"
/>
      <h1 className="text-5xl font-bold mt-6">
        Hi, I'm <span className="text-cyan-400">Raviraj Bhinge</span>
      </h1>

      <p className="text-xl text-gray-300 mt-4">
        Full Stack Java Developer
      </p>

      <div className="flex gap-6 mt-6 text-3xl">
        <a href="https://github.com/" target="_blank">
          <FaGithub />
        </a>

        <a href="https://linkedin.com/" target="_blank">
          <FaLinkedin />
        </a>
      </div>
    </section>
  );
};

export default Hero;