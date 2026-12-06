import { infoPanel } from "@/data/portfolio";

export default function InfoPanel() {
  return (
    <section className="pf-section" id="contact">
      <div className="pf-section-head">
        <div>
          <div className="pf-section-tag">{"// contact"}</div>
          <h2 className="pf-section-title">Get In Touch</h2>
        </div>
        <span className="pf-section-note">open to opportunities</span>
      </div>

      <div className="info-panel">
        <div className="info-panel-bar">
          <span className="info-panel-icon" aria-hidden="true">▤</span>
          <span className="info-panel-title">{infoPanel.panelTitle}</span>
        </div>

        <div className="info-panel-body">
          <div className="info-panel-fields">
            {infoPanel.fields.map((field) => (
              <div key={field.label} className="info-panel-row">
                <span className="info-panel-label">{field.label}</span>
                {field.isStatus ? (
                  <span className="info-panel-status">
                    <span className="info-panel-status-dot" />
                    {field.value}
                  </span>
                ) : (
                  <span className="info-panel-value">{field.value}</span>
                )}
              </div>
            ))}
          </div>

          <div className="info-panel-actions">
            {infoPanel.actions.map((action) => (
              <a
                key={action.label}
                href={action.href}
                className="pf-btn pf-btn-primary"
                target={action.href.startsWith("http") ? "_blank" : undefined}
                rel={action.href.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                {action.label}
                <span aria-hidden="true">→</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
