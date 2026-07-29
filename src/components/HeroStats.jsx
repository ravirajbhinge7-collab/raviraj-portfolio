const stats = [
  {
    number: "10+",
    label: "Projects",
  },
  {
    number: "Java",
    label: "Full Stack",
  },
  {
    number: "Quick",
    label: "Learner",
  },
];

const HeroStats = () => {
  return (
    <div className="flex flex-wrap gap-5 mt-10">

      {stats.map((item, index) => (
        <div
          key={index}
          className="group
          w-32
          rounded-2xl
          border border-cyan-500/20
          bg-white/5
          backdrop-blur-lg
          p-5
          text-center
          transition-all
          duration-300
          hover:-translate-y-2
          hover:border-cyan-400
          hover:shadow-[0_0_25px_rgba(34,211,238,.35)]"
        >

          <h3 className="text-2xl font-bold text-cyan-400">
            {item.number}
          </h3>

          <p className="text-gray-300 text-sm mt-2">
            {item.label}
          </p>

        </div>
      ))}

    </div>
  );
};

export default HeroStats;