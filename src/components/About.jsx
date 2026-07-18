import profileImg from "../assets/profile.jpg";

const About = () => {
  return (
    <section
      id="about"
      className="py-24 bg-gradient-to-b from-[#111827] via-[#0B1120] to-[#111827] text-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div data-aos="fade-down">
          <h2 className="text-5xl font-extrabold text-center">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>

          <p className="text-center text-gray-400 mt-4 mb-14 max-w-2xl mx-auto">
            Get to know more about my journey, skills and passion for Full Stack
            Development.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-14 items-center">

          {/* Left Side */}
          <div
            data-aos="zoom-in"
            className="flex justify-center"
          >
            <img
              src={profileImg}
              alt="Raviraj"
              className="w-80 rounded-3xl border-4 border-cyan-400 shadow-2xl transition-all duration-500 hover:scale-105 hover:shadow-cyan-500/50"
            />
          </div>

          {/* Right Side */}
          <div data-aos="fade-left">

            <h3 className="text-3xl font-bold text-cyan-300 mb-6">
              Full Stack Java Developer
            </h3>

            <p className="text-gray-300 leading-8 mb-6">
              I am a passionate <span className="text-cyan-400">Full Stack Java Developer</span>
              with strong knowledge of Java, Spring Boot, React.js, Node.js,
              MySQL and MongoDB. I enjoy creating responsive, scalable and
              user-friendly web applications.
            </p>

            <p className="text-gray-300 leading-8 mb-8">
              My goal is to build high-quality software solutions while
              continuously improving my skills and learning modern technologies.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-5">

              <div className="bg-white/5 backdrop-blur-lg border border-cyan-500/20 rounded-2xl p-5 text-center hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(34,211,238,0.3)] transition">
                <h4 className="text-3xl font-bold text-cyan-400">10+</h4>
                <p className="text-gray-300 mt-2">Technologies</p>
              </div>

              <div className="bg-white/5 backdrop-blur-lg border border-cyan-500/20 rounded-2xl p-5 text-center hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(34,211,238,0.3)] transition">
                <h4 className="text-3xl font-bold text-cyan-400">3+</h4>
                <p className="text-gray-300 mt-2">Projects</p>
              </div>

              <div className="bg-white/5 backdrop-blur-lg border border-cyan-500/20 rounded-2xl p-5 text-center hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(34,211,238,0.3)] transition">
                <h4 className="text-3xl font-bold text-cyan-400">100%</h4>
                <p className="text-gray-300 mt-2">Dedication</p>
              </div>

              <div className="bg-white/5 backdrop-blur-lg border border-cyan-500/20 rounded-2xl p-5 text-center hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(34,211,238,0.3)] transition">
                <h4 className="text-3xl font-bold text-cyan-400">2025</h4>
                <p className="text-gray-300 mt-2">Graduate</p>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default About;