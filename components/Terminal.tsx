type Tone = "green" | "amber" | "blue";

export function Terminal({
  tone,
  children,
}: {
  tone: Tone;
  children: React.ReactNode;
}) {
  return <div className={`term-${tone}`}>{children}</div>;
}