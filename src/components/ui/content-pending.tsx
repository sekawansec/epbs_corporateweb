export function ContentPending({
  title,
  body,
  label,
}: {
  title?: string;
  body: string;
  label?: string;
}) {
  return (
    <div className="support-pending">
      {label && <p className="eyebrow">{label}</p>}
      {title && <h3>{title}</h3>}
      <p>{body}</p>
    </div>
  );
}
