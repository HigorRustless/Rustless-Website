export function SectionTitle({ code, title, text, inverse = false }: { code: string; title: string; text?: string; inverse?: boolean }) {
  return (
    <div className={`v2-section-title ${inverse ? "inverse" : ""}`}>
      <span className="tech-code">{code}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
