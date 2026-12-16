
import { ArrowRight } from "lucide-react";

function Button({
  children,
  href,
  variant = "primary",
  className = "",
  icon = false,
  ...props
}) {
  const styles = {
    primary:
      "bg-brand text-dark hover:bg-cyan-300 shadow-lg shadow-cyan-500/10",

    secondary:
      "border border-white/15 bg-white/5 text-white hover:border-brand hover:text-brand",

    ghost:
      "text-slate-300 hover:bg-white/5 hover:text-brand",
  };

  const classes = `
    inline-flex items-center justify-center gap-2
    rounded-full px-6 py-3
    text-sm font-semibold
    transition-all duration-300
    hover:-translate-y-0.5
    focus-visible:outline-2
    focus-visible:outline-brand
    ${styles[variant] || styles.primary}
    ${className}
  `;

  const content = (
    <>
      {children}
      {icon && <ArrowRight size={18} />}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {content}
    </button>
  );
}

export default Button;
