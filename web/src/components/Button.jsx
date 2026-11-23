export default function Button({ type, children, ...rest }) {
  return (
    <button type={type} className="btn" {...rest}>
      {children}
    </button>
  );
}
