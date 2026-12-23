const CREDENTIALS = [
  { value: "11", label: "Years of IELTS Excellence" },
  { value: "9+", label: "Years of Immigration & Visa Expertise" },
  { value: "Approved", label: "by the Ministry of External Affairs" },
] as const;

export function TrustBand() {
  return (
    <ul
      className="mt-8 flex flex-col gap-4 border-t border-white/20 pt-6 sm:flex-row sm:gap-0 sm:divide-x sm:divide-white/20"
      aria-label="Our credentials"
    >
      {CREDENTIALS.map(({ value, label }) => (
        <li key={label} className="flex items-center gap-3 sm:px-6 sm:first:pl-0 sm:last:pr-0 lg:px-10">
          <span className="w-36 shrink-0 font-display text-3xl font-bold leading-none text-white sm:w-auto lg:text-4xl">
            {value}
          </span>
          <span className="max-w-[12rem] text-[0.6875rem] font-semibold uppercase leading-relaxed tracking-[0.14em] text-white/75">
            {label}
          </span>
        </li>
      ))}
    </ul>
  );
}
