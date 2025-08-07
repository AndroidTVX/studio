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
      <g stroke="white" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* Sphinx/Figurehead */}
        <path d="M40 30 C 42 25, 48 25, 50 30 C 52 25, 58 25, 60 30" />
        <path d="M50 30 V 55" />
        <path d="M35 55 H 65" />
        <path d="M40 40 C 35 45, 35 55, 40 60" />
        <path d="M60 40 C 65 45, 65 55, 60 60" />
        <path d="M45 60 V 65" />
        <path d="M55 60 V 65" />
        
        {/* Wave */}
        <path d="M25 80 Q 37.5 70, 50 80 T 75 80" />
      </g>
    </svg>
  );
}
