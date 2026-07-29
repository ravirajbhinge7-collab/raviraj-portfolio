import {
  FaJava,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaNodeJs,
} from "react-icons/fa";

import {
  SiSpringboot,
  SiJavascript,
  SiTailwindcss,
  SiBootstrap,
  SiMysql,
  SiMongodb,
  SiExpress,
} from "react-icons/si";

const skills = [
  { name: "Java", icon: <FaJava size={45} className="text-orange-500" /> },
  { name: "Spring Boot", icon: <SiSpringboot size={45} className="text-green-500" /> },
  { name: "React.js", icon: <FaReact size={45} className="text-cyan-400" /> },
  { name: "JavaScript", icon: <SiJavascript size={45} className="text-yellow-400" /> },
  { name: "HTML5", icon: <FaHtml5 size={45} className="text-orange-600" /> },
  { name: "CSS3", icon: <FaCss3Alt size={45} className="text-blue-500" /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss size={45} className="text-cyan-500" /> },
  { name: "Bootstrap", icon: <SiBootstrap size={45} className="text-purple-500" /> },
  { name: "Node.js", icon: <FaNodeJs size={45} className="text-green-600" /> },
  { name: "Express.js", icon: <SiExpress size={45} className="text-white" /> },
  { name: "MySQL", icon: <SiMysql size={45} className="text-blue-400" /> },
  { name: "MongoDB", icon: <SiMongodb size={45} className="text-green-500" /> },
  { name: "Git", icon: <FaGitAlt size={45} className="text-red-500" /> },
  { name: "GitHub", icon: <FaGithub size={45} className="text-white" /> },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-24 bg-gradient-to-b from-[#0B1120] via-[#111827] to-[#0B1120] text-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div data-aos="fade-down">
          <h2 className="text-5xl font-extrabold text-center">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              My Skills
            </span>
          </h2>

          <p className="text-center text-gray-400 mt-4 mb-14 max-w-2xl mx-auto">
            Technologies and tools I use to build responsive, scalable and
            modern full-stack web applications.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">

          {skills.map((skill, index) => (
            <div
              key={index}
              data-aos="zoom-in"
              data-aos-delay={index * 100}
              className="group h-48 bg-white/5 backdrop-blur-lg border border-cyan-500/20 rounded-3xl p-6 flex flex-col items-center justify-center hover:border-cyan-400 hover:-translate-y-3 hover:scale-105 hover:shadow-[0_0_30px_rgba(34,211,238,0.35)] transition-all duration-500"
            >

              <div className="transition-transform duration-500 group-hover:scale-125 group-hover:rotate-6">
                {skill.icon}
              </div>

              <h3 className="mt-5 text-lg font-semibold text-center text-gray-200 group-hover:text-cyan-300 transition-all duration-300">
                {skill.name}
              </h3>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Skills;