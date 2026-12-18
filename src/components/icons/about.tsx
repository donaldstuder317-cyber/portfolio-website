import type { SVGProps } from 'react';

export interface AboutIconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. */
  size?: number | string;
}

/** Shared 24px outline-icon shell; strokes inherit `currentColor`. */
function Outline({
  size = 20,
  children,
  ...props
}: AboutIconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth={1.8}
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'
      {...props}
    >
      {children}
    </svg>
  );
}

export const ShieldCheckIcon = (p: AboutIconProps) => (
  <Outline {...p}>
    <path d='M12 3 5 6v5c0 4.5 3 8.2 7 10 4-1.8 7-5.5 7-10V6l-7-3Z' />
    <path d='m9 12 2 2 4-4' />
  </Outline>
);

export const ClockIcon = (p: AboutIconProps) => (
  <Outline {...p}>
    <circle cx='12' cy='12' r='9' />
    <path d='M12 7v5l3 2' />
  </Outline>
);

export const StarIcon = (p: AboutIconProps) => (
  <Outline {...p}>
    <path d='m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z' />
  </Outline>
);

export const PinIcon = (p: AboutIconProps) => (
  <Outline {...p}>
    <path d='M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z' />
    <circle cx='12' cy='10' r='2.5' />
  </Outline>
);

export const CapIcon = (p: AboutIconProps) => (
  <Outline {...p}>
    <path d='m2 9 10-5 10 5-10 5L2 9Z' />
    <path d='M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5' />
    <path d='M22 9v6' />
  </Outline>
);

export const CodeIcon = (p: AboutIconProps) => (
  <Outline {...p}>
    <path d='m8 8-4 4 4 4' />
    <path d='m16 8 4 4-4 4' />
    <path d='m13.5 5-3 14' />
  </Outline>
);

export const TerminalIcon = (p: AboutIconProps) => (
  <Outline {...p}>
    <rect x='3' y='4' width='18' height='16' rx='2' />
    <path d='m7 9 3 3-3 3' />
    <path d='M13 15h4' />
  </Outline>
);

export const WrenchIcon = (p: AboutIconProps) => (
  <Outline {...p}>
    <path d='M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.77 3.77Z' />
  </Outline>
);

export const ChatIcon = (p: AboutIconProps) => (
  <Outline {...p}>
    <path d='M4 5h16v11H9l-5 4V5Z' />
    <path d='M8 9.5h8M8 12.5h5' />
  </Outline>
);

export const FlagIcon = (p: AboutIconProps) => (
  <Outline {...p}>
    <path d='M5 21V4' />
    <path d='M5 4h12l-2 4 2 4H5' />
  </Outline>
);

export const UsersIcon = (p: AboutIconProps) => (
  <Outline {...p}>
    <circle cx='9' cy='8' r='3.2' />
    <path d='M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6' />
    <circle cx='17' cy='9' r='2.5' />
    <path d='M17 14c2.5 0 4.5 2 4.5 4.5' />
  </Outline>
);
