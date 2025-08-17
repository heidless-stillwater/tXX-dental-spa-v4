import type { SVGProps } from 'react';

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
      <path d="M16.13 6.44a2.76 2.76 0 0 0-3.9 0L12 6.6l-.23-.16a2.76 2.76 0 0 0-3.9 0L4 10.28a2.76 2.76 0 0 0 0 3.9l.23.16.03.02a11.95 11.95 0 0 0 3.3 1.87c.72.33 1.5.57 2.22.84.45.17.92.32 1.34.46.25.08.5.15.75.22h.01c.25-.07.5-.14.75-.22.42-.14.89-.29 1.34-.46.72-.27 1.5-.51 2.22-.84a11.95 11.95 0 0 0 3.3-1.87l.03-.02.23-.16a2.76 2.76 0 0 0 0-3.9Z" />
      <path d="M12 15V6.6" />
      <path d="m5 16 1-1" />
      <path d="m18 15 1 1" />
      <path d="m9 18 1-1" />
      <path d="m14 17 1 1" />
    </svg>
  );
}
