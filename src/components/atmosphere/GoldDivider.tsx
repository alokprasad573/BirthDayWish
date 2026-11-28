export function GoldDivider({ compact = false }: { compact?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`mx-auto flex items-center justify-center gap-3 ${
        compact ? "my-4 w-36" : "my-6 w-52"
      }`}
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#D6B36A]/55" />
      <span className="h-1.5 w-1.5 rotate-45 border border-[#D6B36A]/80 bg-[#F5E6C8]/30" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#D6B36A]/55" />
    </div>
  );
}
