"use client";

import { useEffect, useState, useRef } from "react";
import { terminalLines } from "@/data/portfolio";

export default function TerminalContact() {
  const [visibleLines, setVisibleLines] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let i = 0;
          const interval = setInterval(() => {
            i++;
            setVisibleLines(i);
            if (i >= terminalLines.length) clearInterval(interval);
          }, 600);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="pf-section" id="terminal" ref={sectionRef}>
      <div className="pf-section-head">
        <div>
          <div className="pf-section-tag">~/terminal</div>
          <h2 className="pf-section-title">Get In Touch</h2>
        </div>
        <span className="pf-section-note">open a session</span>
      </div>

      <div className="pf-term">
        <div className="pf-term-bar">
          <span className="pf-term-dot" style={{ background: "#ff5f57" }} />
          <span className="pf-term-dot" style={{ background: "#febc2e" }} />
          <span className="pf-term-dot" style={{ background: "#28c840" }} />
          <span className="pf-term-bar-title">visitor@portfolio — zsh</span>
        </div>
        <div className="pf-term-body">
          {terminalLines.slice(0, visibleLines).map((line, idx) => (
            <div key={idx} className="pf-term-line">
              {line.type === "command" ? (
                <>
                  <span className="pf-term-prompt">{line.prompt}</span>
                  <span className="pf-term-out">{line.text}</span>
                  {idx === visibleLines - 1 && line.text === "" && (
                    <span className="pf-term-cursor" />
                  )}
                </>
              ) : (
                <span className="pf-term-out">{line.text}</span>
              )}
            </div>
          ))}
          {visibleLines === 0 && (
            <div className="pf-term-line">
              <span className="pf-term-prompt">visitor@portfolio:~$</span>
              <span className="pf-term-cursor" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
