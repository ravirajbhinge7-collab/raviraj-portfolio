import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaPaperPlane,
} from "react-icons/fa";

const Contact = () => {
  const form = useRef();
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    setLoading(true);

    emailjs
      .sendForm(
        "service_b77vlo7",
        "template_3s85f1v",
        form.current,
        "KduNPNBJHzSvrsjI8"
      )
      .then(() => {
        alert("✅ Message Sent Successfully!");
        form.current.reset();
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        alert("❌ Failed to send message.");
        setLoading(false);
      });
  };

  return (
    <section
      id="contact"
      className="py-24 bg-gradient-to-b from-[#111827] via-[#0B1120] to-[#111827] text-white px-6"
    >
      <div className="max-w-6xl mx-auto">
        <h2
          data-aos="fade-down"
          className="text-5xl font-extrabold text-center"
        >
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Contact Me
          </span>
        </h2>

        <p className="text-center text-gray-400 mt-5 mb-14 max-w-2xl mx-auto">
          Have a project or job opportunity? Feel free to reach out. I'll be
          happy to connect with you.
        </p>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Left Card */}
          <div
            data-aos="fade-right"
            className="bg-white/5 backdrop-blur-xl border border-cyan-500/20 rounded-3xl p-8 hover:border-cyan-400 hover:-translate-y-2 hover:shadow-[0_0_35px_rgba(34,211,238,0.35)] transition-all duration-500"
          >
            <h3 className="text-2xl font-bold text-cyan-300 mb-8">
              Get In Touch
            </h3>
            <div className="mb-8 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 p-4">
           <p className="text-cyan-300 font-semibold">
          🟢 Currently Available for Full-Time Opportunities
        </p>

        <p className="text-gray-400 text-sm mt-2">
        Open to Full Stack Java Developer, React Developer and Spring Boot Developer roles.
       </p>
      </div>

            <div className="space-y-7">
              <div className="flex items-center gap-4">
                <FaEnvelope className="text-cyan-400 text-2xl" />
                <span>ravirajbhinge7@gmail.com</span>
              </div>

              <div className="flex items-center gap-4">
                <FaPhone className="text-cyan-400 text-2xl" />
                <span>+91 7666995200</span>
              </div>

              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-cyan-400 text-2xl" />
                <span>Maharashtra, India</span>
              </div>

              <div className="flex items-center gap-4">
                <FaGithub className="text-cyan-400 text-2xl" />
                <a
                  href="https://github.com/ravirajbhinge7-collab"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-400"
                >
                  GitHub Profile
                </a>
              </div>

              <div className="flex items-center gap-4">
                <FaLinkedin className="text-cyan-400 text-2xl" />
                <a
                  href="https://www.linkedin.com/in/mr-raviraj-bhinge-0b9007416"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-400"
                >
                  LinkedIn Profile
                </a>
              </div>
            </div>
          </div>

          {/* Right Card */}
          <div
            data-aos="fade-left"
            className="bg-white/5 backdrop-blur-lg border border-cyan-500/20 rounded-3xl p-8 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,0.3)] transition"
          >
            <form
              ref={form}
              onSubmit={sendEmail}
              className="space-y-5"
            >
              <input
                type="text"
                name="from_name"
                placeholder="Your Name"
                required
                className="w-full p-4 rounded-xl bg-[#0B1120] border border-cyan-500/30 focus:border-cyan-400 outline-none"
              />

              <input
                type="email"
                name="from_email"
                placeholder="Your Email"
                required
                className="w-full p-4 rounded-xl bg-[#0B1120] border border-cyan-500/30 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/30 outline-none transition-all duration-300"
              />

              <textarea
                rows="6"
                name="message"
                placeholder="Your Message"
                required
                className="w-full p-4 rounded-xl bg-[#0B1120] border border-cyan-500/30 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/30 outline-none transition-all duration-300"
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-3 bg-cyan-500 text-black font-bold py-4 rounded-xl hover:bg-cyan-400 hover:scale-105 hover:shadow-[0_0_25px_rgba(34,211,238,0.45)] transition-all duration-300 disabled:opacity-70"
              >
                <FaPaperPlane />
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;