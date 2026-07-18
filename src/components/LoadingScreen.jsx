const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 bg-[#0B1120] flex flex-col items-center justify-center z-[99999]">

      <div className="w-20 h-20 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>

      <h1 className="mt-8 text-4xl font-bold text-cyan-400">
        Raviraj Bhinge
      </h1>

      <p className="text-gray-400 mt-3">
        Loading Portfolio...
      </p>

    </div>
  );
};

export default LoadingScreen;