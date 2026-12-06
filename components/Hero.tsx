import { personalInfo } from "@/data/portfolio";
import DeviceCarousel from "./DeviceCarousel";

export default function Hero() {
  return (
    <section className="pf-hero" id="hero">
      <div className="pf-hero-text">
        <div className="pf-eyebrow">
          <span className="pf-eyebrow-bar" />
          <span>{"// building tools people actually ship"}</span>
        </div>

        <h1 className="pf-name">
          {personalInfo.firstName}{" "}
          <span className="accent">Developer</span>
        </h1>

        <p className="pf-role">
          <span className="hl">{personalInfo.title.split(" & ")[0]}</span>
          {" & "}
          <span className="hl">{personalInfo.title.split(" & ")[1]}</span>
        </p>

        <p className="pf-desc">{personalInfo.description}</p>

        <div className="pf-cta-row">
          <a href="#work" className="pf-btn pf-btn-primary">
            View Projects Work
            <span aria-hidden="true">→</span>
          </a>
          <a
            href={personalInfo.github}
            className="pf-btn pf-btn-ghost"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>
        </div>
      </div>

      <DeviceCarousel />
    </section>
  );
}
