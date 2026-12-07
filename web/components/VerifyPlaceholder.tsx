export function VerifyPlaceholder({
  topic,
  fallback = null,
}: {
  topic: string;
  fallback?: string | null;
}) {
  if (process.env.NODE_ENV === "development") {
    return (
      <span className="inline-block bg-amber-100 text-amber-900 border border-amber-300 text-xs font-mono px-2 py-0.5 rounded">
        {`[[VERIFY: ${topic}]]`}
      </span>
    );
  }
  if (!fallback) return null;
  return <>{fallback}</>;
}
