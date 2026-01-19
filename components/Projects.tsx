import Image from "next/image";
import Reveal from "./Reveal";

const projects = [
  {
    title: "Crypto Wallet",
    desc: "Ethereum-based wallet that processes real blockchain transactions.",
    img: "/projects/wallet.png",
    tech: "Next.js, Solidity, Ethers.js",
  },
  {
    title: "Artist Marketplace",
    desc: "Full-stack e-commerce platform for artists to sell original work.",
    img: "/projects/ecommerce.png",
    tech: "Next.js, Node.js, MongoDB",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <Reveal>
        <h2 className="text-3xl font-semibold mb-10">Projects</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl p-6 bg-white/5 backdrop-blur border border-white/10"
            >
              <Image
                src={p.img}
                alt={p.title}
                width={600}
                height={400}
                className="rounded-lg mb-4"
              />
              <h3 className="text-xl font-medium">{p.title}</h3>
              <p className="text-gray-400 mt-2">{p.desc}</p>
              <p className="text-sm text-gray-500 mt-4">Tech: {p.tech}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
