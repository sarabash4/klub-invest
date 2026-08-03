export default function ApartmentDetailLoading() {
  return (
    <main className="mx-auto w-full max-w-7xl space-y-6 px-6 py-12">
      <div className="h-8 w-52 animate-pulse rounded bg-muted" />
      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="h-80 animate-pulse rounded-2xl bg-muted" />
        <div className="h-80 animate-pulse rounded-2xl bg-muted" />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="h-56 animate-pulse rounded-2xl bg-muted" />
        <div className="h-56 animate-pulse rounded-2xl bg-muted" />
      </div>
    </main>
  );
}
