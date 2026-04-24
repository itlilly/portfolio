// Brand icons (GitHub, LinkedIn) as inline SVGs — lucide-react v1 dropped
// brand marks for licensing reasons.

export function GithubIcon({ size = 18, className }: { size?: number; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 .297a12 12 0 0 0-3.79 23.393c.6.111.82-.26.82-.577 0-.286-.01-1.045-.016-2.05-3.338.725-4.042-1.61-4.042-1.61-.546-1.385-1.332-1.754-1.332-1.754-1.089-.743.082-.728.082-.728 1.204.085 1.838 1.237 1.838 1.237 1.07 1.833 2.807 1.303 3.492.997.108-.775.418-1.303.762-1.603-2.665-.303-5.467-1.333-5.467-5.931 0-1.31.468-2.381 1.236-3.22-.124-.303-.536-1.524.116-3.176 0 0 1.008-.323 3.3 1.23a11.46 11.46 0 0 1 3.003-.403c1.02.005 2.047.138 3.006.403 2.289-1.553 3.296-1.23 3.296-1.23.654 1.652.242 2.873.119 3.176.77.839 1.234 1.91 1.234 3.22 0 4.61-2.806 5.625-5.48 5.921.43.372.814 1.103.814 2.222 0 1.606-.014 2.898-.014 3.293 0 .319.216.694.825.576A12.002 12.002 0 0 0 12 .297z" />
    </svg>
  );
}

export function LinkedinIcon({ size = 18, className }: { size?: number; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S.02 4.88.02 3.5C.02 2.12 1.13 1 2.5 1s2.48 1.12 2.48 2.5zM.25 8h4.5V24H.25V8zm7.75 0h4.3v2.2h.06c.6-1.13 2.07-2.32 4.26-2.32 4.56 0 5.4 3 5.4 6.9V24h-4.5v-7.2c0-1.72-.03-3.94-2.4-3.94-2.4 0-2.77 1.87-2.77 3.82V24H8V8z" />
    </svg>
  );
}
