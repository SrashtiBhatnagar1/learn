"use client";
export default function AnimatedBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute left-1/4 top-10 w-[420px] h-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[var(--accent)]/20 to-transparent blur-3xl opacity-60" />
      <div className="absolute right-1/4 bottom-20 w-[360px] h-[360px] rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[var(--accent-2)]/18 to-transparent blur-3xl opacity-50" />
      {/* subtle, light backdrop removed for airy study look */}
    </div>
  );
}
