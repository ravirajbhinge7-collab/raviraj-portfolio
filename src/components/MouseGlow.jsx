import { useEffect, useState } from "react";

const MouseGlow = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", move);

    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      className="fixed pointer-events-none z-0 w-80 h-80 rounded-full blur-3xl opacity-20"
      style={{
        left: position.x - 160,
        top: position.y - 160,
        background:
          "radial-gradient(circle, rgba(34,211,238,0.8) 0%, transparent 70%)",
      }}
    />
  );
};

export default MouseGlow;