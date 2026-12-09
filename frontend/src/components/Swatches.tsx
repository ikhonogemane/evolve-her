const HEX = /^#[0-9a-fA-F]{6}$/;

export default function Swatches({ colours, label }: { colours: string[]; label: string }) {
  const safe = colours.filter((c) => HEX.test(c));
  if (!label) return null;
  return (
    <div className="mood">
      {safe.length > 0 && (
        <span className="sw" aria-hidden="true">
          {safe.map((c) => (
            <span key={c} style={{ background: c }} />
          ))}
        </span>
      )}
      Dress code: {label}
    </div>
  );
}
