import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
    >
        <title>SU.Control Logo</title>
        <circle cx="50" cy="50" r="50" fill="#D32F2F" />
        <path 
            fill="white" 
            d="M50,32 L56,32 L56,30 L44,30 L44,32 L50,32 Z M59,38 L62,38 L62,36 L38,36 L38,38 L41,38 L41,41 L38,41 L38,43 L62,43 L62,41 L59,41 L59,38 Z M68,76 C63,76 65,72 65,72 L65,45 L35,45 L35,72 C35,72 37,76 32,76 L32,78 C38,78 39,74 39,74 L41,74 L41,84 C41,84 42,88 50,88 C58,88 59,84 59,84 L59,74 L61,74 C61,74 62,78 68,78 L68,76 Z M50,47 L50,72 L52,72 L52,47 L50,47 Z" 
        />
    </svg>
  );
}
