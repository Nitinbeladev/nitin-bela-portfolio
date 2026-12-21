export function SectionHead({
  eyebrow,
  title,
  sub,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  sub?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="mx-auto mb-14 max-w-[820px] text-center md:mb-20">
      <p className="eyebrow mb-5">{eyebrow}</p>
      <h2 className="section-title text-[40px] sm:text-6xl md:text-[68px]">{title}</h2>
      {sub && <p className="mx-auto mt-6 max-w-[620px] text-lg text-ink-soft md:text-xl">{sub}</p>}
      {children}
    </div>
  );
}
