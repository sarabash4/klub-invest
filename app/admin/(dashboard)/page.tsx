import Link from "next/link";

export default function AdminHomePage() {
  return (
    <section className="space-y-6">
      <div className="rounded-2xl border bg-card p-6 shadow-sm">
        <h1 className="text-2xl font-medium tracking-tight">Admin Dashboard</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          CRUD modules are available for projects, buildings, and apartments.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Link href="/admin/projects" className="rounded-2xl border bg-card p-5 shadow-sm transition hover:shadow-md">
          <h2 className="text-lg font-medium">Projects</h2>
          <p className="mt-1 text-sm text-muted-foreground">Manage project information.</p>
        </Link>
        <Link href="/admin/buildings" className="rounded-2xl border bg-card p-5 shadow-sm transition hover:shadow-md">
          <h2 className="text-lg font-medium">Buildings</h2>
          <p className="mt-1 text-sm text-muted-foreground">Manage building records and status.</p>
        </Link>
        <Link href="/admin/apartments" className="rounded-2xl border bg-card p-5 shadow-sm transition hover:shadow-md">
          <h2 className="text-lg font-medium">Apartments</h2>
          <p className="mt-1 text-sm text-muted-foreground">Manage inventory and availability.</p>
        </Link>
      </div>
    </section>
  );
}
