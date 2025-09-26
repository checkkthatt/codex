import type { ReactNode, SVGProps } from "react";

export type IconProps = SVGProps<SVGSVGElement>;

const iconClasses = "h-5 w-5";

const createOutlineIcon = (path: ReactNode) =>
  function Icon({ className = "", ...props }: IconProps) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth={1.5}
        stroke="currentColor"
        className={`${iconClasses} ${className}`.trim()}
        {...props}
      >
        {path}
      </svg>
    );
  };

export const Bars3Icon = createOutlineIcon(
  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
);

export const BellIcon = createOutlineIcon(
  <path
    strokeLinecap="round"
    strokeLinejoin="round"
    d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75V9a6 6 0 10-12 0v.75a8.967 8.967 0 01-2.31 6.022c1.76.64 3.6 1.085 5.455 1.31m5.712 0a24.255 24.255 0 01-5.712 0m5.712 0a3 3 0 11-5.712 0"
  />
);

export const MagnifyingGlassIcon = createOutlineIcon(
  <path
    strokeLinecap="round"
    strokeLinejoin="round"
    d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1010.5 18.75a7.5 7.5 0 006.15-3.15z"
  />
);

export const MoonIcon = createOutlineIcon(
  <path
    strokeLinecap="round"
    strokeLinejoin="round"
    d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z"
  />
);

export const SunIcon = createOutlineIcon(
  <>
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 3v1.5M12 19.5V21m8.485-8.485H21M3 12H1.5m16.97 7.07l-1.06-1.06M6.09 6.09L5.03 5.03m13.94 0l-1.06 1.06M6.09 17.91l-1.06 1.06"
    />
    <circle cx={12} cy={12} r={3.75} fill="none" />
  </>
);

export const PlusIcon = createOutlineIcon(
  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
);

export const CloudArrowUpIcon = createOutlineIcon(
  <path
    strokeLinecap="round"
    strokeLinejoin="round"
    d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3m9-3.75a4.5 4.5 0 00-8.91-1.2A4.502 4.502 0 006 15.75h1.5"
  />
);

export const DocumentArrowDownIcon = createOutlineIcon(
  <path
    strokeLinecap="round"
    strokeLinejoin="round"
    d="M12 16.5v-6m0 0l2.25 2.25M12 10.5l-2.25 2.25M18 20.25H6a1.5 1.5 0 01-1.5-1.5V5.25A1.5 1.5 0 016 3.75h7.5L18 8.25v10.5a1.5 1.5 0 01-1.5 1.5z"
  />
);
