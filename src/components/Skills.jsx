const Skills = () => {
  const skills = [
    "Java",
    "Spring Boot",
    "React",
    "JavaScript",
    "HTML",
    "CSS",
    "Tailwind CSS",
    "MySQL",
    "Git",
    "GitHub",
    "REST API",
    "Bootstrap",
  ];

  return (
    <section
      id="skills"
      className="py-20 bg-[#0B1120] text-white px-6"
    >
      <h2 className="text-4xl font-bold text-center text-cyan-400 mb-12">
        My Skills
      </h2>

      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="bg-[#111827] border border-cyan-400 rounded-xl p-6 text-center font-semibold hover:bg-cyan-500 hover:text-black transition duration-300 shadow-lg"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;