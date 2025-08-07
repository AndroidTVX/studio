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
      <circle cx="50" cy="50" r="50" fill="black" />
      <path
        d="M29 70C33.3333 63.3333 42.6 57.2 55 60V70H29Z"
        fill="white"
      />
      <path
        d="M55 30V60M55 42C66.5 42 71 49 71 53C71 57 66.5 64 55 64"
        stroke="white"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
