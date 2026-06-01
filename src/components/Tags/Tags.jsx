/* Reusable pill-tag list. Styles live in global.css (.tags / .tag). */
export default function Tags({ items = [], className = "" }) {
  if (!items.length) return null;
  return (
    <div className={`tags${className ? ` ${className}` : ""}`}>
      {items.map((t) => (
        <span className="tag" key={t}>
          {t}
        </span>
      ))}
    </div>
  );
}
