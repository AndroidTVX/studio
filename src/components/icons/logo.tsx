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
        <circle cx="12" cy="12" r="11" fill="currentColor"/>
        <path d="M12 6.5L8 11.5H16L12 6.5Z" fill="white" stroke="white" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8.5 11.5L8 16.5C8 16.5 9.5 15.5 12 15.5C14.5 15.5 16 16.5 16 16.5L15.5 11.5H8.5Z" fill="white" stroke="white" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 18C10 17.5 11 17.5 12 17.5C13 17.5 14 17.5 15 18" stroke="white" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9.5 9.5H14.5V11.5H9.5V9.5Z" fill="white" stroke="white" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M11 7.5H13V9.5H11V7.5Z" fill="white" stroke="white" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
