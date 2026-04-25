"use client";

import { useEffect, useState } from "react";

type SectionId = "home" | "about" | "skills" | "projects" | "contact";

const LINKS: { id: SectionId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

function isSectionId(x: string): x is SectionId {
  return LINKS.some((l) => l.id === x);
}

function getHashSection(): SectionId {
  const hash = window.location.hash.replace("#", "");
  return isSectionId(hash) ? hash : "home";
}

export default function Nav() {
  const [active, setActive] = useState<SectionId>("home");

  const scrollToId = (id: SectionId) => {
    const el = document.getElementById(id);
    if (!el) return;

    const y = el.getBoundingClientRect().top + window.scrollY - 90; // sticky header offset
    window.scrollTo({ top: y, behavior: "smooth" });

    history.replaceState(null, "", `#${id}`);
    setActive(id);
  };

  useEffect(() => {
    // Set active on first load (if url already has #skills)
    setActive(getHashSection());

    // Update on hash changes
    const onHashChange = () => setActive(getHashSection());
    window.addEventListener("hashchange", onHashChange);

    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    // Highlight based on scroll position
    const ids: SectionId[] = ["home", "about", "skills", "projects", "contact"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const io = new IntersectionObserver(
      (entries) => {
        const best = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0];

        if (best?.target?.id && isSectionId(best.target.id)) {
          const id = best.target.id as SectionId;
          setActive(id);
          history.replaceState(null, "", `#${id}`);
        }
      },
      {
        threshold: [0.2, 0.35, 0.5, 0.65],
        rootMargin: "-20% 0px -55% 0px",
      }
    );

    elements.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <header style={{ padding: "22px 0", position: "sticky", top: 0, zIndex: 50 }}>
      <div
        className="glass"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "14px 16px",
          gap: 12,
        }}
      >
        <div style={{ fontWeight: 900, fontSize: 18 }}>
          Portfolio<span style={{ color: "var(--accent)" }}>.</span>
        </div>

        <nav style={{ display: "flex", alignItems: "center", gap: 14, fontWeight: 800, fontSize: 14, flexWrap: "wrap" }}>
          {LINKS.map((l) => {
            const isActive = active === l.id;
            return (
              <button
                key={l.id}
                onClick={() => scrollToId(l.id)}
                className="btn"
                style={{
                  background: "transparent",
                  padding: "10px 10px",
                  borderRadius: 12,
                  position: "relative",
                  color: isActive ? "var(--accent)" : "var(--text)",
                  opacity: isActive ? 1 : 0.9,
                }}
              >
                {l.label}
                {isActive ? (
                  <span
                    style={{
                      position: "absolute",
                      left: 10,
                      right: 10,
                      bottom: 4,
                      height: 2,
                      borderRadius: 999,
                      background: "var(--accent)",
                    }}
                  />
                ) : null}
              </button>
            );
          })}

          <button className="btn btn-accent" onClick={() => scrollToId("contact")}>
            Hire Me
          </button>
        </nav>
      </div>
    </header>
  );
}