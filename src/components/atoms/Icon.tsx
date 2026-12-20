type IconProps = { name: "menu" | "bag" | "arrow"; size?: number };

export function Icon({ name, size = 20 }: IconProps) {
  if (name === "menu") {
    return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7H20M4 12H20M4 17H20" stroke="currentColor" strokeWidth="1.5" /></svg>;
  }
  if (name === "arrow") {
    return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12H19M14 7L19 12L14 17" stroke="currentColor" strokeWidth="1.5" /></svg>;
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5.5 8.5H18.5L17.5 20H6.5L5.5 8.5Z" stroke="currentColor" strokeWidth="1.5" /><path d="M9 9V7C9 5.34315 10.3431 4 12 4C13.6569 4 15 5.34315 15 7V9" stroke="currentColor" strokeWidth="1.5" /></svg>;
}
