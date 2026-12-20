import styles from "./atoms.module.css";

type BrandLogoProps = {
  size?: "sm" | "md";
  showWordmark?: boolean;
};

export function BrandLogo({ size = "md", showWordmark = true }: BrandLogoProps) {
  const iconSize = size === "sm" ? 28 : 34;

  return (
    <span className={`${styles.brandLogo} ${size === "sm" ? styles.brandLogoSm : ""}`}>
      <svg
        className={styles.brandMark}
        width={iconSize}
        height={iconSize}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Faceted octagonal haute-parfumerie seal */}
        <path
          d="M12.5 3.5H27.5L36.5 12.5V27.5L27.5 36.5H12.5L3.5 27.5V12.5L12.5 3.5Z"
          stroke="var(--color-accent)"
          strokeWidth="1.2"
        />
        {/* Inner delicate hairline frame */}
        <path
          d="M14 7H26L33 14V26L26 33H14L7 26V14L14 7Z"
          stroke="var(--color-accent)"
          strokeWidth="0.6"
          strokeOpacity="0.45"
        />
        {/* Sculpted architectural M monogram */}
        <path
          d="M12.2 28.2V14.2L20 23.4L27.8 14.2V28.2"
          stroke="currentColor"
          strokeWidth="1.55"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        {/* Subtle horizontal serif feet for timeless elegance */}
        <path
          d="M10.4 28.2H14M26 28.2H29.6"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="square"
        />
        {/* Delicate diamond essence crown */}
        <path
          d="M20 10.6L21.6 12.5L20 14.4L18.4 12.5L20 10.6Z"
          fill="var(--color-accent)"
        />
      </svg>
      {showWordmark && <span className={styles.brandWordmark}>MATELOR</span>}
    </span>
  );
}
