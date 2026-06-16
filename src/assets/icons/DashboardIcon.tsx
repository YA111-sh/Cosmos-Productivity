interface DashboardIconProps {
  active?: boolean;
}

export default function DashboardIcon({ active = false }: DashboardIconProps) {
  const op = active ? 1 : 0.82;
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      {/* top-left – violet/purple */}
      <rect
        x="2"
        y="2"
        width="9"
        height="9"
        rx="2.5"
        fill="#7C3AED"
        opacity={op}
      />
      {/* top-right – sky blue */}
      <rect
        x="13"
        y="2"
        width="9"
        height="9"
        rx="2.5"
        fill="#0EA5E9"
        opacity={op}
      />
      {/* bottom-left – emerald */}
      <rect
        x="2"
        y="13"
        width="9"
        height="9"
        rx="2.5"
        fill="#10B981"
        opacity={op}
      />
      {/* bottom-right – amber */}
      <rect
        x="13"
        y="13"
        width="9"
        height="9"
        rx="2.5"
        fill="#F59E0B"
        opacity={op}
      />
    </svg>
  );
}
