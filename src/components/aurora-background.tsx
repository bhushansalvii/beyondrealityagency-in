export function AuroraBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 aurora-bg" />
      <div className="absolute -top-32 -left-32 h-[55vw] w-[55vw] rounded-full bg-aurora-magenta/30 blur-3xl animate-drift" />
      <div className="absolute top-1/3 -right-32 h-[45vw] w-[45vw] rounded-full bg-aurora-blue/30 blur-3xl animate-drift [animation-delay:-4s]" />
      <div className="absolute -bottom-32 left-1/4 h-[50vw] w-[50vw] rounded-full bg-aurora-teal/25 blur-3xl animate-drift [animation-delay:-8s]" />
      <div
        className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />
    </div>
  );
}
