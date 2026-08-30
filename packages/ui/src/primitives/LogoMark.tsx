export type LogoMarkVariant = "full" | "teal" | "black" | "white";

const strokeColors: Record<LogoMarkVariant, [arc1: string, arc2: string, node: string]> = {
  full: ["#0F5566", "#5E9A72", "#E08A3C"],
  teal: ["#0F5566", "#0F5566", "#0F5566"],
  black: ["#0E2A33", "#0E2A33", "#0E2A33"],
  white: ["#FFFFFF", "#FFFFFF", "#FFFFFF"],
};

/**
 * "The Clasp" — Succor's canonical mark. Two arcs reach toward each other
 * but never close, with a node standing for the person they hold.
 * Ported from export/logos/a-clasp/*.svg.
 */
export function LogoMark({
  variant = "full",
  size = 32,
  title = "Succor Innovations",
}: {
  variant?: LogoMarkVariant;
  size?: number | string;
  title?: string;
}) {
  const [arc1, arc2, node] = strokeColors[variant];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label={title}
      style={{ flex: "none" }}
    >
      <path
        d="M76 30 C76 15 54 10 40 20 C27 29 30 44 47 49"
        fill="none"
        stroke={arc1}
        strokeWidth={11}
        strokeLinecap="round"
      />
      <path
        d="M53 51 C70 56 73 71 60 80 C46 90 24 85 24 70"
        fill="none"
        stroke={arc2}
        strokeWidth={11}
        strokeLinecap="round"
      />
      <circle cx={50} cy={50} r={10} fill={node} />
    </svg>
  );
}
