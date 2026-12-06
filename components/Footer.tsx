import { personalInfo } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="pf-footer">
      <div className="pf-footer-term">
        <div className="pf-footer-prompt">
          <span className="accent">{"// connect"}</span> — Let&apos;s build
          something great together.
        </div>
        <div className="pf-footer-links">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a href={`mailto:${personalInfo.email}`}>Email</a>
        </div>
      </div>
      <p className="pf-copyright">
        © {new Date().getFullYear()} {personalInfo.name}. All systems
        operational.
      </p>
    </footer>
  );
}
