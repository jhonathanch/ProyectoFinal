import React from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

export default function AnimatedBackground() {
  const particlesInit = async (main) => {
    await loadFull(main);
  };

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        fullScreen: { enable: true, zIndex: -1 },
        background: {
          color: "#f5f7fa", // color base
        },
        fpsLimit: 60,
        particles: {
          number: { value: 50, density: { enable: true, area: 800 } },
          color: { value: ["#2575fc", "#6a11cb", "#ffd700"] },
          shape: { type: "circle" },
          opacity: { value: 0.6, random: true },
          size: { value: { min: 2, max: 6 } },
          move: { enable: true, speed: 1, direction: "none", outModes: "bounce" },
          links: { enable: true, distance: 120, color: "#aaa", opacity: 0.4, width: 1 },
        },
        interactivity: {
          events: {
            onHover: { enable: true, mode: "repulse" },
            onClick: { enable: true, mode: "push" },
          },
          modes: {
            repulse: { distance: 100 },
            push: { quantity: 4 },
          },
        },
        detectRetina: true,
      }}
    />
  );
}
