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
            d="M50 25 L65 45 L65 65 L55 75 L55 60 L45 60 L45 75 L35 65 L35 45 L50 25 Z M50 55 C52.76 55 55 52.76 55 50 C55 47.24 52.76 45 50 45 C47.24 45 45 47.24 45 50 C45 52.76 47.24 55 50 55 Z"
            stroke="white"
            strokeWidth="3"
            strokeLinejoin="round"
        />
        <path
            fill="none"
            stroke="white"
            strokeWidth="4"
            strokeLinecap="round"
            d="M25 80 Q 50 70, 75 80"
        />
    </svg>
  );
}
