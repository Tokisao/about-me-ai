// fixed dotted-grid layer behind the whole app
export default function DotGrid() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 opacity-[0.12]"
      style={{
        backgroundImage: "radial-gradient(#162630 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    />
  );
}
