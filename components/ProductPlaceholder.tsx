export default function ProductPlaceholder({
  hindiName,
  name,
  colorFrom,
  colorTo,
  className = "",
}: {
  hindiName: string;
  name: string;
  colorFrom: string;
  colorTo: string;
  className?: string;
}) {
  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden ${className}`}
      style={{ backgroundImage: `linear-gradient(135deg, ${colorFrom}, ${colorTo})` }}
    >
      <span className="absolute -right-8 -top-8 text-9xl opacity-10" aria-hidden>
        🌿
      </span>
      <span className="px-4 text-center font-serif text-3xl font-semibold text-white drop-shadow-sm sm:text-4xl">
        {hindiName}
      </span>
      <span className="mt-2 text-xs font-medium uppercase tracking-widest text-white/80">
        {name}
      </span>
    </div>
  );
}
