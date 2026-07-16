const Projects = () => {
  const projects = [
    {
      title: "E-Commerce Website",
      description:
        "A full-stack MERN e-commerce application with JWT Authentication, Add to Cart, Admin Dashboard, Payment Integration and REST APIs.",
      tech: "React.js • Node.js • Express.js • MongoDB",
      github: "https://github.com/ravirajbhinge7-collab",
      demo: "#",
    },
    {
      title: "Bank Management System",
      description:
        "Bank Management System with Employee Login, CRUD Operations, Dashboard, Search & Filter and JWT Authentication.",
      tech: "React.js • Node.js • Express.js • MongoDB",
      github:
        "https://github.com/ravirajbhinge7-collab/Bank-Management-System",
      demo: "#",
    },
    {
      title: "Student Management System",
      description:
        "Student Management System with responsive UI, CRUD operations, modern dashboard and user-friendly interface.",
      tech: "React.js • Node.js • Express.js • MongoDB",
      github: "https://github.com/ravirajbhinge7-collab",
      demo: "#",
    },
  ];

  return (
    <section
      id="projects"
      className="py-20 bg-[#0B1120] text-white px-6"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-cyan-400 mb-12">
          My Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-[#111827] border border-cyan-500 rounded-2xl p-6 shadow-lg hover:-translate-y-2 hover:shadow-cyan-500/30 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold mb-3 text-cyan-300">
                {project.title}
              </h3>

              <p className="text-gray-300 mb-4">
                {project.description}
              </p>

              <p className="text-sm text-cyan-400 font-semibold mb-6">
                {project.tech}
              </p>

              <div className="flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-cyan-500 text-black px-4 py-2 rounded-lg font-semibold hover:bg-cyan-400"
                >
                  GitHub
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-cyan-500 px-4 py-2 rounded-lg hover:bg-cyan-500 hover:text-black"
                >
                  Live Demo
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;