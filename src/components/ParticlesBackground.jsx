import { useCallback } from "react";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

const ParticlesBackground = () => {
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      className="absolute inset-0"
      options={{
        fullScreen: {
          enable: false,
        },
        background: {
          color: {
            value: "transparent",
          },
        },
        fpsLimit: 60,
        detectRetina: true,
        particles: {
          number: {
            value: 50,
          },
          color: {
            value: "#22d3ee",
          },
          links: {
            enable: true,
            color: "#22d3ee",
            distance: 150,
            opacity: 0.3,
            width: 1,
          },
          move: {
            enable: true,
            speed: 1.5,
          },
          opacity: {
            value: 0.4,
          },
          size: {
            value: 3,
          },
        },
      }}
    />
  );
};

export default ParticlesBackground;