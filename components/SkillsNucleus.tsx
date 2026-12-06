import { skills, personalInfo } from "@/data/portfolio";

// Fixed angles (degrees, 0 = right, going clockwise) for up to 4 branch nodes.
const ANGLES = [-90, 0, 90, 180];

function polar(angleDeg: number, radius: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: 50 + radius * Math.cos(rad),
    y: 50 + radius * Math.sin(rad),
  };
}

export default function SkillsNucleus() {
  const nodeRadius = 38; // % of container
  const positions = skills.map((_, i) => polar(ANGLES[i % ANGLES.length], nodeRadius));

  return (
    <section className="pf-section" id="architecture">
      <div className="pf-section-head">
        <div>
          <div className="pf-section-tag">{"// skills"}</div>
          <h2 className="pf-section-title">Core Stack</h2>
        </div>
        <span className="pf-section-note">
          {skills.reduce((n, c) => n + c.items.length, 0)} tools across {skills.length} areas
        </span>
      </div>

      <div className="nucleus-wrapper">
        <svg
          className="nucleus-lines"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {positions.map((p, i) => (
            <line
              key={i}
              x1={50}
              y1={50}
              x2={p.x}
              y2={p.y}
              className="nucleus-line"
            />
          ))}
        </svg>

        <div className="nucleus-core">
          <span className="nucleus-core-label">{personalInfo.logo}</span>
          <span className="nucleus-core-sub">Core</span>
        </div>

        {skills.map((category, i) => {
          const p = positions[i];
          return (
            <div
              key={category.label}
              className="nucleus-node"
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
            >
              <div className="nucleus-node-title">{category.label}</div>
              <div className="nucleus-node-stem" />
              <div className="nucleus-chips">
                {category.items.map((item) => (
                  <span key={item} className="nucleus-chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
