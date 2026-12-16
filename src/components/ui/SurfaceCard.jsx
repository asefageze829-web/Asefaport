
function SurfaceCard({
  children,
  className = "",
  hover = true,
}) {
  return (
    <div
      className={`
        surface-card
        rounded-2xl
        border
        p-6
        shadow-xl
        transition-all
        duration-300
        ease-out
        ${hover ? "surface-card-hover" : ""}
        ${className}
      `}
    >
      {children}
    </div>
  );
}

export default SurfaceCard;
