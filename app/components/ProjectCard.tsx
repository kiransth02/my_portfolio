type Props = {
  title: string;
  summary: string;
  tech: string[];
  year?: string;
  link?: string;
  repo?: string;
};

export default function ProjectCard({ title, summary, tech, year, link, repo }: Props) {
  return (
    <div className="glass" style={{ padding: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 14 }}>
        <h3 style={{ margin: 0, fontSize: 18, fontWeight: 900 }}>{title}</h3>
        {year ? <span style={{ color: "var(--muted)", fontSize: 12 }}>{year}</span> : null}
      </div>

      <p className="p" style={{ marginTop: 10 }}>{summary}</p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 12 }}>
        {tech.map((t) => (
          <span
            key={t}
            style={{
              fontSize: 12,
              padding: "6px 10px",
              borderRadius: 999,
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.10)",
            }}
          >
            {t}
          </span>
        ))}
      </div>

      {(link || repo) ? (
        <div style={{ display: "flex", gap: 12, marginTop: 14, flexWrap: "wrap" }}>
          {repo ? (
            <a className="btn btn-outline" href={repo} target="_blank" rel="noreferrer">
              Code
            </a>
          ) : null}
          {link ? (
            <a className="btn btn-accent" href={link} target="_blank" rel="noreferrer">
              Demo
            </a>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}