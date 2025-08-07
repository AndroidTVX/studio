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
      {/* Esfinge del Yate */}
      <path
        d="M50 20 C 35 35, 35 60, 50 80 C 65 60, 65 35, 50 20 Z"
        fill="white"
      />
      {/* Ola */}
      <path
        d="M20 75 C 35 65, 65 65, 80 75"
        stroke="white"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />
       {/* Mástil */}
       <path
        d="M50 28 L 50 55"
        stroke="white"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}
