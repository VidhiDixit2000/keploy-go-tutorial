export function Details({
  summary,
  children,
}: {
  summary: string;
  children: React.ReactNode;
}) {
  return (
    <details className="my-6 rounded-md border border-gray-300 dark:border-gray-700 p-4">
      <summary className="cursor-pointer font-medium select-none">
        {summary}
      </summary>
      <div className="mt-4 text-sm">{children}</div>
    </details>
  );
}