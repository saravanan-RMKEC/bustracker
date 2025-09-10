import type { SVGProps } from "react";

export default function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 22a8 8 0 0 0 8-8" />
      <path d="M5 14a8 8 0 0 0 8 8" />
      <path d="M19 14a8 8 0 0 0-8-8" />
      <path d="M12 2a8 8 0 0 0-8 8" />
      <path d="M5 10h.01" />
      <path d="M19 10h.01" />
      <path d="M10 5h.01" />
      <path d="M10 19h.01" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}
