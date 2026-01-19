"use client";

import Reveal from "./Reveal";

export default function Hero() {
  return (
    <header className="min-h-screen flex flex-col justify-center">
      <Reveal>
        <h1 className="text-4xl md:text-6xl font-bold">Prakhar Mishra</h1>

        <p className="mt-4 text-xl text-gray-400">
          Software Developer |{" "}
          <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Web & Blockchain
          </span>
        </p>

        <p className="mt-6 max-w-xl text-gray-300">
          I build production-ready web and blockchain applications focused on
          real-world problems.
        </p>

        <div className="mt-8 flex gap-4">
          <a
            href="#projects"
            className="px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-cyan-500"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-lg border border-gray-600"
          >
            Contact Me
          </a>
        </div>
      </Reveal>
    </header>
  );
}
