import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-[#111827] text-white px-6">
      <div className="max-w-5xl mx-auto">

        <h2 className="text-4xl font-bold text-center text-cyan-400 mb-12">
          Contact Me
        </h2>

        <div className="grid md:grid-cols-2 gap-10">

          <div className="space-y-6">

            <div className="flex items-center gap-4">
              <FaEnvelope className="text-cyan-400 text-2xl" />
              <p>ravirajbhinge7@gmail.com</p>
            </div>

            <div className="flex items-center gap-4">
              <FaPhone className="text-cyan-400 text-2xl" />
              <p>+91 7666995200</p>
            </div>

            <div className="flex items-center gap-4">
              <FaGithub className="text-cyan-400 text-2xl" />
              <a
                href="https://github.com/ravirajbhinge7-collab"
                target="_blank"
                rel="noreferrer"
                className="hover:text-cyan-400"
              >
                github.com/ravirajbhinge7-collab
              </a>
            </div>

            <div className="flex items-center gap-4">
              <FaLinkedin className="text-cyan-400 text-2xl" />
              <a
                href="https://www.linkedin.com/in/mr-raviraj-bhinge-0b9007416"
                target="_blank"
                rel="noreferrer"
                className="hover:text-cyan-400"
              >
                LinkedIn Profile
              </a>
            </div>

          </div>

          <form className="space-y-4">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 rounded-lg bg-[#0B1120] border border-cyan-400"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 rounded-lg bg-[#0B1120] border border-cyan-400"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full p-3 rounded-lg bg-[#0B1120] border border-cyan-400"
            ></textarea>

            <button
              className="bg-cyan-500 px-6 py-3 rounded-lg text-black font-semibold hover:bg-cyan-400"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
};

export default Contact;