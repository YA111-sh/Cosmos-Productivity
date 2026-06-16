interface OrbitLogoProps {
  size?: number;
}

export default function OrbitLogo({ size = 28 }: OrbitLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Orbit ring */}
      <ellipse
        cx="16"
        cy="16"
        rx="14"
        ry="7"
        stroke="var(--accent)"
        strokeWidth="1.8"
        strokeDasharray="3 2"
        transform="rotate(-30 16 16)"
      />
      {/* Planet body */}
      <circle cx="16" cy="16" r="5.5" fill="var(--accent)" opacity="0.9" />
      {/* Small moon */}
      <circle
        cx="25"
        cy="10"
        r="2"
        fill="var(--text-secondary)"
        opacity="0.7"
      />
    </svg>
  );
}
