type CalloutType = "info" | "warning" | "gotcha";

const styles: Record<CalloutType, { box: string; label: string }> = {
  info:    { box: "bg-blue-50 dark:bg-blue-950/40",     label: "Note" },
  warning: { box: "bg-amber-50 dark:bg-amber-950/40",  label: "Watch out" },
  gotcha:  { box: "bg-red-50 dark:bg-red-950/40",        label: "Gotcha" },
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
    <div className={`my-6 p-4 rounded-md ${s.box}`}>
      <p className="font-semibold mb-1 not-prose">{s.label}</p>
      <div className="text-sm [&>p]:my-1">{children}</div>
    </div>
  );
}