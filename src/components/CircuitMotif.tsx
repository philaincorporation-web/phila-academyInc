type Props = {
  className?: string;
  variant?: "branch" | "dots";
};

/**
 * Recreates the circuit-trace motif from the Phila Academy logo:
 * a right-angled trace ending in small hollow nodes. Purely decorative.
 */
export default function CircuitMotif({ className = "", variant = "branch" }: Props) {
  if (variant === "dots") {
    return (
      <svg
        viewBox="0 0 120 80"
        className={className}
        aria-hidden="true"
      >
        {[0, 1, 2, 3].map((row) =>
          [0, 1, 2, 3, 4, 5].map((col) => (
            <circle
              key={`${row}-${col}`}
              cx={8 + col * 20}
              cy={8 + row * 20}
              r={2.5}
              className="fill-current"
            />
          ))
        )}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 220 200" className={className} aria-hidden="true">
      <g className="circuit-line">
        <path d="M210 20 H120 L100 40 V90" />
        <path d="M210 60 H150 L130 80 V120" />
        <path d="M210 100 H170" />
        <path d="M100 90 L60 130 H20" />
        <path d="M130 120 L90 160 H40" />
      </g>
      <g className="circuit-node">
        <circle cx="20" cy="130" r="6" fill="white" stroke="currentColor" strokeWidth="2" />
        <circle cx="40" cy="160" r="6" fill="white" stroke="currentColor" strokeWidth="2" />
        <circle cx="170" cy="100" r="4" />
        <circle cx="210" cy="20" r="4" />
        <circle cx="210" cy="60" r="4" />
      </g>
    </svg>
  );
}
