const skills = ["C", "C++", "Python", "HTML", "CSS", "JavaScript"];

export default function SkillsPage() {
  return (
    <section className="shell section">
      <div className="section-kicker">Toolkit</div>
      <h2>Skills in progress.</h2>
      <p className="section-copy">
        This initial list is editable later. It does not imply professional
        proficiency; skill levels will only be published after confirmation.
      </p>
      <div className="card-grid">
        {skills.map((skill) => (
          <article className="info-card" key={skill}>
            <h3>{skill}</h3>
            <p>Learning / developing</p>
          </article>
        ))}
      </div>
    </section>
  );
}
