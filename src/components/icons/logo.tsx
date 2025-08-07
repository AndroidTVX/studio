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
        d="M50 15 C 30 35, 30 65, 50 85 C 70 65, 70 35, 50 15 Z"
        fill="white"
      />
      {/* Ola */}
      <path
        d="M15 80 C 35 70, 65 70, 85 80"
        stroke="white"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
      />
       {/* Mástil */}
       <path
        d="M50 25 L 50 60"
        stroke="white"
        strokeWidth="8"
        strokeLinecap="round"
      />
    </svg>
  );
}
