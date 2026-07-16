const Experience = () => {
  return (
    <section
      id="experience"
      className="py-20 bg-[#111827] text-white px-6"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-cyan-400 text-center mb-12">
          Experience
        </h2>

        <div className="bg-[#0B1120] p-8 rounded-xl border border-cyan-400 shadow-lg">
          <h3 className="text-2xl font-semibold">
            Java Full Stack Developer Intern
          </h3>

          <p className="text-cyan-400 mt-2">
            Cognifyz Technologies
          </p>

          <p className="text-gray-400 mt-1">
            June 2025 - July 2025
          </p>

          <ul className="list-disc ml-6 mt-5 text-gray-300 space-y-2">
            <li>Developed responsive web applications using React.</li>
            <li>Worked on Java and Spring Boot backend development.</li>
            <li>Integrated REST APIs with frontend.</li>
            <li>Used Git and GitHub for version control.</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Experience;