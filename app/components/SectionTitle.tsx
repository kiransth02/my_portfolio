export default function SectionTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div className="badge">Portfolio</div>
      <h2 className="h2" style={{ marginTop: 14 }}>
        {title}
      </h2>
      {subtitle ? (
        <p className="p" style={{ marginTop: 10, maxWidth: 760 }}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}