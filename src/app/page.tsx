import Link from "next/link";

const focusAreas = [
  {
    title: "Software Development",
    description: "Building programming foundations and practical software projects."
  },
  {
    title: "Artificial Intelligence",
    description: "Exploring how intelligent systems can support real-world problem solving."
  },
  {
    title: "Computer Engineering",
    description: "Learning the fundamentals behind software, systems and technology."
  }
];

export default function HomePage() {
  return (
    <>
      <section className="shell hero">
        <div className="eyebrow">
          <span className="dot" />
          COMPUTER ENGINEERING STUDENT · PUNE, INDIA
        </div>
        <h1>
          Yash Bhosale.
          <br />
          <span className="gradient-text">Building with curiosity.</span>
        </h1>
        <p className="lead">
          I&apos;m a Computer Engineering student interested in software
          development, artificial intelligence and emerging technologies.
          This portfolio is where I document what I learn and the projects I build.
        </p>
        <div className="actions">
          <Link className="btn btn-primary" href="/projects">Explore projects</Link>
          <Link className="btn btn-secondary" href="/about">About me</Link>
        </div>
      </section>

      <section className="shell section">
        <div className="section-kicker">Areas of focus</div>
        <h2>Learning, building, improving.</h2>
        <p className="section-copy">
          A growing collection of technical interests and practical work.
          Project details and verified achievements will be added as they are ready.
        </p>
        <div className="card-grid">
          {focusAreas.map((item) => (
            <article className="info-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
