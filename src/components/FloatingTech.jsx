import {
  FaJava,
  FaReact,
  FaNodeJs,
} from "react-icons/fa";

import {
  SiSpringboot,
  SiMongodb,
  SiMysql,
} from "react-icons/si";

const techs = [
  {
    icon: <FaJava className="text-orange-400 text-2xl" />,
    angle: "0deg",
  },
  {
    icon: <FaReact className="text-cyan-400 text-2xl" />,
    angle: "60deg",
  },
  {
    icon: <SiSpringboot className="text-green-400 text-2xl" />,
    angle: "120deg",
  },
  {
    icon: <FaNodeJs className="text-green-500 text-2xl" />,
    angle: "180deg",
  },
  {
    icon: <SiMongodb className="text-green-400 text-2xl" />,
    angle: "240deg",
  },
  {
    icon: <SiMysql className="text-blue-400 text-2xl" />,
    angle: "300deg",
  },
];

const FloatingTech = () => {
  return (
    <>
      {techs.map((tech, index) => (
        <div
          key={index}
          className="orbit z-30"
          style={{
            "--angle": tech.angle,
          }}
        >
          <div className="w-14 h-14 rounded-full bg-[#111827]/90 border border-cyan-400 flex items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.4)] backdrop-blur-md hover:scale-110 transition">
            {tech.icon}
          </div>
        </div>
      ))}
    </>
  );
};

export default FloatingTech;