type IconProps = {
  name: "menu" | "bag" | "arrow" | "plus" | "minus" | "close" | "trash" | "check";
  size?: number;
};

export function Icon({ name, size = 20 }: IconProps) {
  if (name === "menu") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 7H20M4 12H20M4 17H20" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }
  if (name === "arrow") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 12H19M14 7L19 12L14 17" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }
  if (name === "plus") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }
  if (name === "minus") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 12H19" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }
  if (name === "close") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }
  if (name === "check") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 12.5L9.5 17L19 7.5" stroke="currentColor" strokeWidth="1.75" />
      </svg>
    );
  }
  if (name === "trash") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4.5 7H19.5M9.5 7V4.5H14.5V7M7.5 7L8.25 19H15.75L16.5 7" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5.5 8.5H18.5L17.5 20H6.5L5.5 8.5Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 9V7C9 5.34315 10.3431 4 12 4C13.6569 4 15 5.34315 15 7V9" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
