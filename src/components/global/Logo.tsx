export function Logo({ color = "white", className = "" }: { color?: "white" | "primary" | "secondary", className?: string }) {
  const isWhite = color === "white";

  return (
    <div className={`flex items-center ${className}`}>
      <img
        src="/logo.svg"
        alt="Nestangle"
        className={`h-12 w-auto ${isWhite ? "brightness-0 invert" : ""}`}
      />
    </div>
  );
}
