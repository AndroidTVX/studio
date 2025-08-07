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
      <circle cx="50" cy="50" r="50" fill="currentColor" />
      <path
        d="M25 62.5 C 35 52.5, 45 47.5, 55 52.5 S 75 67.5, 75 62.5 M25 62.5 C 35 72.5, 45 77.5, 55 72.5 S 75 57.5, 75 62.5"
        stroke="white"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M75 37.5 C 70 45, 60 52.5, 50 52.5 C 40 52.5, 30 45, 25 37.5"
        stroke="white"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
