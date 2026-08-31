type CalloutType = "info" | "warning" | "gotcha";

const styles: Record<CalloutType, { box: string; label: string }> = {
  info:    { box: "border-blue-500 bg-blue-50 dark:bg-blue-950/40",     label: "Note" },
  warning: { box: "border-amber-500 bg-amber-50 dark:bg-amber-950/40",  label: "Watch out" },
  gotcha:  { box: "border-red-500 bg-red-50 dark:bg-red-950/40",        label: "Gotcha" },
};

export function Callout({
  type = "info",
  children,
}: {
  type?: CalloutType;
  children: React.ReactNode;
}) {
  const s = styles[type];
  return (
    <div className={`my-6 border-l-4 p-4 rounded-r-md ${s.box}`}>
      <p className="font-semibold mb-1 not-prose">{s.label}</p>
      <div className="text-sm [&>p]:my-1">{children}</div>
    </div>
  );
}