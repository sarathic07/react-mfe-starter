export default function Button({ variant = 'primary', ...props }) {
  return <button type="button" className={`ui-btn ui-btn--${variant}`} {...props} />;
}
