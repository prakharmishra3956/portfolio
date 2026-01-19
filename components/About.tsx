import Reveal from "./Reveal";

export default function About() {
  return (
    <section className="py-24 max-w-3xl">
      <Reveal>
        <h2 className="text-3xl font-semibold mb-6">About Me</h2>
        <p className="text-gray-400 leading-relaxed">
          I’m a computer science student focused on building scalable web and
          blockchain applications. I enjoy turning complex systems into simple
          user experiences and shipping complete products.
        </p>
      </Reveal>
    </section>
  );
}
