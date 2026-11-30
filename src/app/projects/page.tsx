export default function ProjectsPage() {
  return (
    <section className="shell section">
      <div className="section-kicker">Selected work</div>
      <h2>Projects.</h2>
      <p className="section-copy">
        Project entries will be added with their actual status, technologies,
        repository links and demonstrations. Concepts will be clearly labelled
        as concepts or prototypes.
      </p>
      <div className="card-grid">
        <article className="info-card">
          <h3>PrayogMitra</h3>
          <p>Virtual laboratory / PocketLab AI concept. Status: concept / prototype.</p>
        </article>
        <article className="info-card">
          <h3>PharmaConnect</h3>
          <p>Pharmacy inventory-sharing concept. Status: concept / prototype.</p>
        </article>
      </div>
    </section>
  );
}
