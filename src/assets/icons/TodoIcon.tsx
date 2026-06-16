interface TodoIconProps {
  active?: boolean;
}

export default function TodoIcon({ active = false }: TodoIconProps) {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 30 30"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="checkGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#50B0F8" />
          <stop offset="55%" stopColor="#1B7FD4" />
          <stop offset="100%" stopColor="#0F5BAD" />
        </linearGradient>
      </defs>
      <path
        d="M4 15 C6 15 8.5 18.5 10.5 20.8 C11.5 22 12.2 22.5 13 22.5 C13.8 22.5 14.8 21 16.5 18.5 C19 15 22 11 26.5 7"
        stroke="url(#checkGrad)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity={active ? 1 : 0.7}
      />
    </svg>
  );
}
