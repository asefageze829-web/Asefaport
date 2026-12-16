
function SectionHeading({
  eyebrow,
  title,
  description,
  centered = true,
}) {
  return (
    <div
      className={`
        mb-14 max-w-3xl
        ${centered ? "mx-auto text-center" : "text-left"}
      `}
    >
      {eyebrow && (
        <span className="mb-4 inline-block rounded-full border border-brand/20 bg-brand/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-brand">
          {eyebrow}
        </span>
      )}

      <h2 className="heading-font mb-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="section-description">
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;
