import Particles from "react-tsparticles";

export default function ParticlesBG() {
  return (
    <Particles
      className="absolute inset-0"
      options={{
        particles: {
          color: { value: "#0ff" },
          links: { enable: true, color: "#0ff", opacity: 0.2 },
          move: { enable: true, speed: 1 },
          number: { value: 50 },
        },
      }}
    />
  );
}
