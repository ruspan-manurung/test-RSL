export default function Button({ children, className = "", ...props }) {
  return (
    <button
      {...props}
      className={`
        bg-brand-primary text-text-inverted
        hover:bg-brand-primaryHover
        transition-colors
        rounded font-bold
        ${className}
      `}
    >
      {children}
    </button>
  );
}
