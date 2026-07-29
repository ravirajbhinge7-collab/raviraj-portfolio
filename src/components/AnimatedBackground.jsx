const AnimatedBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden z-0">

      {/* Cyan Blob */}
      <div
        className="absolute -top-32 -left-32 w-[500px] h-[500px]
        rounded-full bg-cyan-500/20 blur-[120px] animate-pulse"
      />

      {/* Blue Blob */}
      <div
        className="absolute bottom-0 -right-32 w-[500px] h-[500px]
        rounded-full bg-blue-500/20 blur-[120px] animate-pulse"
        style={{ animationDelay: "2s" }}
      />

      {/* Purple Blob */}
      <div
        className="absolute top-1/2 left-1/2 w-[350px] h-[350px]
        rounded-full bg-purple-500/20 blur-[120px] animate-pulse"
        style={{
          transform: "translate(-50%, -50%)",
          animationDelay: "4s",
        }}
      />

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(to right,#22d3ee 1px,transparent 1px),
            linear-gradient(to bottom,#22d3ee 1px,transparent 1px)
          `,
          backgroundSize: "70px 70px",
        }}
      />
    </div>
  );
};

export default AnimatedBackground;