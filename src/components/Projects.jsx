import { useState } from "react";
import ecommerceImg from "../assets/ecommerce.png";
import bankImg from "../assets/bank.png";
import studentImg from "../assets/student.png";

import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const Projects = () => {
  const [filter, setFilter] = useState("All");

  const projects = [
    {
      title: "E-Commerce Website",
      category: "Full Stack",
      image: ecommerceImg,
      description:
        "A full-stack MERN e-commerce application with JWT Authentication, Add to Cart, Admin Dashboard, Payment Integration and REST APIs.",
      tech: ["React", "Node.js", "Express", "MongoDB"],
      github: "#",
      demo: "#",
      status: "In Progress",
    },
    {
      title: "Bank Management System",
      category: "Java",
      image: bankImg,
      description:
        "Bank Management System with Employee Login, CRUD Operations, Dashboard, Search & Filter and JWT Authentication.",
      tech: ["Java", "MySQL", "JDBC"],
      github:
        "https://github.com/ravirajbhinge7-collab/Bank-Management-System",
      demo: "#",
      status: "Completed",
    },
    {
      title: "Student Management System",
      category: "React",
      image: studentImg,
      description:
        "Student Management System with responsive UI, CRUD operations, modern dashboard and user-friendly interface.",
      tech: ["React", "Tailwind CSS", "JavaScript"],
      github: "#",
      demo: "#",
      status: "In Progress",
    },
  ];

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <section
      id="projects"
      className="py-24 bg-gradient-to-b from-[#0B1120] via-[#111827] to-[#0B1120] text-white px-6"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-extrabold text-center">
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Featured Projects
          </span>
        </h2>

        <p className="text-center text-gray-400 mt-4 mb-10 max-w-2xl mx-auto">
          Here are some of my Full Stack Development projects built using
          modern technologies.
        </p>

        {/* Filter Buttons */}
        <div className="flex justify-center gap-4 flex-wrap mb-12">
          {["All", "Full Stack", "Java", "React"].map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`px-5 py-2 rounded-full font-semibold transition-all duration-300 ${
                filter === item
                  ? "bg-cyan-500 text-black"
                  : "bg-[#1f2937] text-white hover:bg-cyan-500 hover:text-black"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Project Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <div
              key={index}
              className="group h-full flex flex-col rounded-3xl overflow-hidden bg-white/5 backdrop-blur-lg border border-cyan-500/20 hover:border-cyan-400 hover:-translate-y-3 hover:scale-[1.02] transition-all duration-500 hover:shadow-[0_0_35px_rgba(34,211,238,0.35)]"
            >
               <div className="relative overflow-hidden">
  <img
    src={project.image}
    alt={project.title}
    className="w-full h-56 object-cover transition duration-700 group-hover:scale-110"
  />

  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-transparent to-transparent opacity-70"></div>

  {index === 0 && (
    <span className="absolute top-4 left-4 bg-cyan-400 text-black px-3 py-1 rounded-full text-xs font-bold shadow-lg">
      ⭐ Featured
    </span>
  )}
</div>

              <div className="p-6 flex flex-col h-full">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-2xl font-bold text-cyan-300">
                    {project.title}
                  </h3>

                  <span
                    className={`text-xs px-3 py-1 rounded-full font-semibold ${
                      project.status === "Completed"
                        ? "bg-green-500/20 text-green-400"
                        : "bg-yellow-500/20 text-yellow-300"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                <p className="text-gray-300 leading-7 flex-grow">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 my-6">
                  {project.tech.map((item, i) => (
                    <span
                      key={i}
                      className="bg-cyan-500/10 border border-cyan-500 text-cyan-300 px-3 py-1 rounded-full text-xs"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-3 mt-auto">
                  {project.github === "#" ? (
                    <button
                      disabled
                      className="flex-1 flex items-center justify-center gap-2 bg-gray-700 text-gray-400 py-3 rounded-xl cursor-not-allowed"
                    >
                      <FaGithub />
                      Private
                    </button>
                  ) : (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 bg-cyan-500 text-black py-3 rounded-xl font-semibold hover:bg-cyan-400 transition"
                    >
                      <FaGithub />
                      GitHub
                    </a>
                  )}

                  {project.demo === "#" ? (
                    <button
                      disabled
                      className="flex-1 flex items-center justify-center gap-2 border border-gray-600 text-gray-400 py-3 rounded-xl cursor-not-allowed"
                    >
                      <FaExternalLinkAlt />
                      Coming Soon
                    </button>
                  ) : (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 border border-cyan-500 text-cyan-300 py-3 rounded-xl hover:bg-cyan-500 hover:text-black transition"
                    >
                      <FaExternalLinkAlt />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;