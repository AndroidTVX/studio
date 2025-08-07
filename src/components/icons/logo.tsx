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
      <g fill="white">
        <path d="M50 25 L65 55 L35 55 Z" />
        <path d="M48 55 L48 40 L52 40 L52 55 Z" />
        <path d="M30 60 Q40 50, 50 60 T70 60" stroke="white" strokeWidth="4" fill="none" />
        <path d="M25 70 Q35 60, 50 70 T75 70" stroke="white" strokeWidth="4" fill="none" />
        <path d="M20 80 Q30 70, 50 80 T80 80" stroke="white" strokeWidth="4" fill="none" />
      </g>
    </svg>
  );
}
