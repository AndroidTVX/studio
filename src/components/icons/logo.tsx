import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
    >
        <title>SU.Control Logo</title>
        <circle cx="12" cy="12" r="11" fill="black"/>
        <path d="M6 15.5C6 15.5 8 13.5 12 13.5C16 13.5 18 15.5 18 15.5V17.5H6V15.5Z" fill="white" stroke="white" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9.5 8.5L12 5.5L14.5 8.5H9.5Z" fill="white" stroke="white" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 8.5V13.5" stroke="white" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
