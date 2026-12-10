export default function Card({ title, children }) {
  return (
    <section className="ui-card">
      {title && <h2 className="ui-card__title">{title}</h2>}
      {children}
    </section>
  );
}
