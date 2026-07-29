const AvailabilityBadge = () => {
  return (
    <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/30 backdrop-blur-md shadow-lg mb-6">

      <span className="relative flex h-3 w-3">
        <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 animate-ping opacity-75"></span>
        <span className="relative inline-flex h-3 w-3 rounded-full bg-green-400"></span>
      </span>

      <span className="text-cyan-200 text-sm font-medium tracking-wide">
        Available for Full-Time Opportunities
      </span>

    </div>
  );
};

export default AvailabilityBadge;