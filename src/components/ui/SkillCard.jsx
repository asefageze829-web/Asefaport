
function SurfaceCard({
  children,
  className = "",
}) {
  return (
    <div
      className={`
        group relative overflow-hidden
        rounded-2xl
        border border-white/10
        bg-surface/80
        p-6
        shadow-xl shadow-black/10
        transition-all duration-300
        hover:-translate-y-1
        hover:border-brand/40
        hover:shadow-cyan-500/5
        ${className}
      `}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand/5 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}

export default SurfaceCard;
