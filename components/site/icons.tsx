function Icon({ d }: { d: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  );
}

export const ArrowRight = () => <Icon d="M3 12h18M14 5l7 7-7 7" />;
export const ExpandIcon = () => <Icon d="M3 10V3h7m4 0h7v7M3 14v7h7m4 0h7v-7" />;
export const CloseIcon = () => <Icon d="M5 5l14 14M19 5 5 19" />;
