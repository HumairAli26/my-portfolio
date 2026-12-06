import { skills } from "@/data/portfolio";

export default function SkillsGrid() {
  return (
    <section className="pf-section" id="architecture">
      <div className="pf-section-head">
        <div>
          <div className="pf-section-tag">~/architecture</div>
          <h2 className="pf-section-title">Tech Stack & Skills</h2>
        </div>
        <span className="pf-section-note">core competencies</span>
      </div>

      <div className="pf-skills-grid">
        {skills.map((category) => (
          <div key={category.label} className="pf-skill-cell">
            <div className="pf-skill-label">{category.label}</div>
            <div className="pf-skill-items">
              {category.items.map((item, i) => (
                <span key={item}>
                  {item}
                  {i < category.items.length - 1 && (
                    <span className="pf-skill-sep"> · </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
