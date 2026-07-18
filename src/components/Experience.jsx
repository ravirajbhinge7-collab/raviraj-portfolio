import {
  FaBriefcase,
  FaCalendarAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 bg-gradient-to-b from-[#111827] via-[#0B1120] to-[#111827] text-white px-6"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <h2 className="text-5xl font-extrabold text-center">
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Experience
          </span>
        </h2>

        <p className="text-center text-gray-400 mt-5 mb-16 max-w-3xl mx-auto text-lg">
          My professional internship experience in Full Stack Java Development.
        </p>

        {/* Timeline */}
        <div className="relative border-l-4 border-cyan-500 ml-4">

          {/* Experience Card */}
          <div className="relative ml-10">

            {/* Timeline Dot */}
            <span className="absolute -left-[54px] top-8 w-6 h-6 bg-cyan-400 rounded-full border-4 border-[#0B1120]"></span>

            <div className="bg-white/5 backdrop-blur-lg border border-cyan-500/20 rounded-3xl p-8 hover:border-cyan-400 hover:shadow-[0_0_35px_rgba(34,211,238,0.35)] transition-all duration-500">

              {/* Title */}
              <div className="flex flex-wrap justify-between items-center gap-3">

                <div>
                  <h3 className="text-3xl font-bold text-cyan-300 flex items-center gap-3">
                    <FaBriefcase />
                    Java Full Stack Developer Intern
                  </h3>

                  <p className="text-xl mt-2 font-semibold">
                    Cognifyz Technologies
                  </p>
                </div>

                <span className="bg-cyan-500/20 text-cyan-300 border border-cyan-500 px-4 py-2 rounded-full text-sm font-semibold">
                  Internship
                </span>

              </div>

              {/* Duration */}
              <div className="flex flex-wrap gap-6 mt-6 text-gray-300">

                <div className="flex items-center gap-2">
                  <FaCalendarAlt className="text-cyan-400" />
                  June 2025 – July 2025
                </div>

                <div className="flex items-center gap-2">
                  <FaMapMarkerAlt className="text-cyan-400" />
                  Remote
                </div>

              </div>

              {/* Responsibilities */}
              <ul className="mt-8 space-y-4 text-gray-300 leading-7">

                <li>
                  ✔ Developed responsive web applications using React.js.
                </li>

                <li>
                  ✔ Built backend modules using Java and Spring Boot.
                </li>

                <li>
                  ✔ Integrated REST APIs between frontend and backend.
                </li>

                <li>
                  ✔ Worked with MySQL and MongoDB databases.
                </li>

                <li>
                  ✔ Used Git & GitHub for version control and collaboration.
                </li>

              </ul>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-3 mt-8">

                {[
                  "Java",
                  "Spring Boot",
                  "React",
                  "Node.js",
                  "REST API",
                  "MySQL",
                  "MongoDB",
                  "Git",
                  "GitHub",
                ].map((tech, index) => (
                  <span
                    key={index}
                    className="bg-cyan-500/10 border border-cyan-500 text-cyan-300 px-4 py-2 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Experience;