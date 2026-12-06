import { projects } from "@/data/portfolio";

export default function ProjectCards() {
  return (
    <section className="pf-section" id="work">
      <div className="pf-section-head">
        <div>
          <div className="pf-section-tag">{"// projects"}</div>
          <h2 className="pf-section-title">Featured Work</h2>
        </div>
        <span className="pf-section-note">
          {projects.length} projects • {projects.filter((p) => p.status === "production").length} in production
        </span>
      </div>

      <div className="pf-grid">
        {projects.map((project) => (
          <article key={project.id} className="pf-card">
            <div className="pf-card-head">
              <span>{project.id}.tsx</span>
              <span
                className={`pf-card-status ${
                  project.status === "production"
                    ? "pf-card-status--live"
                    : "pf-card-status--dev"
                }`}
              >
                {project.statusLabel}
              </span>
            </div>
            <div className="pf-card-body">
              <h3 className="pf-card-title">{project.title}</h3>
              <p className="pf-card-desc">{project.description}</p>
              <div className="pf-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="pf-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
