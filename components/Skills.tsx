import Reveal from "./Reveal";

const skills = {
  Frontend: ["React", "Next.js", "Tailwind CSS"],
  Backend: ["Node.js", "REST APIs"],
  Blockchain: ["Solidity", "Ethereum", "Hardhat"],
  Tools: ["Git", "GitHub", "Vercel"],
};

export default function Skills() {
  return (
    <section className="py-24">
      <Reveal>
        <h2 className="text-3xl font-semibold mb-10">Skills</h2>

        <div className="grid md:grid-cols-4 gap-8">
          {Object.entries(skills).map(([title, items]) => (
            <div key={title}>
              <h3 className="mb-4 font-medium">{title}</h3>
              <ul className="text-gray-400 space-y-2">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
