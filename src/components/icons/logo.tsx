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
        d="M62.5 35h-25v-5h25v5zM50 40l17.5 15H32.5L50 40zM65 57.5v5H35v-5h30zM70 65H30l5 10h30l5-10z"
        fill="white"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M50 40V65" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
