type JariLogoProps = {
  size?: number;
};

export function JariLogo({ size = 32 }: JariLogoProps) {
  const height = Math.max(24, size);

  return (
    <span className="inline-flex shrink-0 items-center gap-2.5 select-none">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        style={{ width: `${height}px`, height: `${height}px` }}
      >
        <rect width="40" height="40" rx="11" fill="#244a35" />
        <g stroke="#eef3eb" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.1">
          <path d="M20 26c-.6-5.5.6-9.5 0-15.5" />
          <path d="M20 17.5c-6.2.4-9.8-2.2-9.8-7.6 5.8-.9 9.2 2.1 9.8 7.6Z" />
          <path d="M20 15.2c1.1-5.6 4.5-8.3 10.5-7.6-.8 5.8-4 8.7-10.5 7.6Z" />
          <path d="M10.5 27.2c5.4-2.4 13.6-2.4 19 0" />
          <path d="M9 31.2c6.2-2.2 15.8-2.2 22 0" />
        </g>
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.25rem] font-semibold tracking-tight text-[#244a35]">
          L-PRES
        </span>
        <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#547253]">
          Livestock Platform
        </span>
      </span>
    </span>
  );
}

export const LpresLogo = JariLogo;
