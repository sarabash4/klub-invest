export default function ApartmentsLoading() {
  return (
    <main className="mx-auto w-full max-w-7xl space-y-6 px-6 py-12">
      <div className="h-8 w-56 animate-pulse rounded bg-muted" />
      <div className="h-16 animate-pulse rounded-2xl bg-muted" />
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="h-80 animate-pulse rounded-2xl bg-muted" />
        ))}
      </div>
    </main>
  );
}
