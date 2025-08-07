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
      <circle cx="50" cy="50" r="50" fill="#D43A2A" />
      <path
        d="M50 30 C 40 40, 40 55, 50 65 C 60 55, 60 40, 50 30 Z"
        fill="white"
      />
      <path
        d="M30 68 C 40 60, 60 60, 70 68"
        stroke="white"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
       <path
        d="M50 35 L 50 50"
        stroke="white"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}
