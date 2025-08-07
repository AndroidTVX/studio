import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      fill="none"
    >
      <title>SU.Control Logo</title>
      <defs>
        <linearGradient id="logoGradient" x1="50" y1="0" x2="50" y2="100" gradientUnits="userSpaceOnUse">
          <stop stopColor="#D43A2A" />
          <stop offset="1" stopColor="#F06533" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="50" fill="url(#logoGradient)" />
      <path
        d="M65.625 25C54.375 31.25 46.875 40.625 53.125 50C59.375 59.375 50.625 68.75 34.375 75"
        stroke="white"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
