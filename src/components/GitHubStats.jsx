import { useEffect, useState } from "react";
import axios from "axios";
import { FaGithub, FaCodeBranch, FaBook } from "react-icons/fa";

const GitHubStats = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    axios
      .get("https://api.github.com/users/ravirajbhinge7-collab")
      .then((res) => setUser(res.data))
      .catch((err) => console.log(err));
  }, []);

  if (!user) {
    return (
      <section
        id="github"
        className="py-24 bg-gradient-to-b from-[#111827] via-[#0B1120] to-[#111827] text-center text-white"
      >
        Loading GitHub Stats...
      </section>
    );
  }

  return (
    <section
      id="github"
      className="py-24 bg-gradient-to-b from-[#111827] via-[#0B1120] to-[#111827] text-white px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-extrabold text-center">
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            GitHub Statistics
          </span>
        </h2>

        <p className="text-center text-gray-400 mt-4 mb-14">
          Live data fetched from GitHub API.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8 text-center hover:scale-105 transition">
            <FaGithub className="text-5xl mx-auto text-cyan-400 mb-4" />
            <h3 className="text-4xl font-bold">{user.public_repos}</h3>
            <p className="text-gray-400 mt-2">Repositories</p>
          </div>

          <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8 text-center hover:scale-105 transition">
            <FaCodeBranch className="text-5xl mx-auto text-cyan-400 mb-4" />
            <h3 className="text-4xl font-bold">{user.followers}</h3>
            <p className="text-gray-400 mt-2">Followers</p>
          </div>

          <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8 text-center hover:scale-105 transition">
            <FaBook className="text-5xl mx-auto text-cyan-400 mb-4" />
            <h3 className="text-4xl font-bold">{user.following}</h3>
            <p className="text-gray-400 mt-2">Following</p>
          </div>

          <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8 text-center hover:scale-105 transition">
            <img
              src={user.avatar_url}
              alt="GitHub Avatar"
              className="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-cyan-400"
            />
            <h3 className="text-xl font-bold">{user.login}</h3>
            <p className="text-gray-400">GitHub Profile</p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default GitHubStats;