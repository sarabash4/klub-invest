import Link from "next/link";

export function PublicFooter() {
  return (
    <footer className="mt-16 border-t bg-card">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-6 py-10 md:grid-cols-2">
        <div className="space-y-2">
          <p className="text-lg font-semibold tracking-[0.2em] text-primary uppercase">
            Klub Invest
          </p>
          <p className="max-w-md text-sm text-muted-foreground">
            Modern residential developments designed for families, professionals, and
            long-term investors in Prishtina.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 text-sm">
          <div className="space-y-2">
            <p className="font-medium">Explore</p>
            <div className="space-y-1 text-muted-foreground">
              <p>
                <Link href="/projects" className="hover:text-foreground">
                  Projects
                </Link>
              </p>
              <p>
                <Link href="/apartments" className="hover:text-foreground">
                  Apartments
                </Link>
              </p>
            </div>
          </div>
          <div className="space-y-2">
            <p className="font-medium">Company</p>
            <div className="space-y-1 text-muted-foreground">
              <p>info@klubinvest.com</p>
              <p>+383 44 000 000</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
