import Link from "next/link";

export default function EventsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex max-w-7xl gap-8 px-6 py-8">

      <aside className="sticky top-6 h-fit w-56 rounded-xl border bg-gray-50 p-5">

        <h2 className="text-lg font-bold">
          Categories
        </h2>

        <ul className="mt-5 space-y-3">

          <li>
            <Link
              href="/events?category=Frontend"
              className="hover:underline"
            >
              Frontend
            </Link>
          </li>

          <li>
            <Link
              href="/events?category=AI"
              className="hover:underline"
            >
              AI
            </Link>
          </li>

          <li>
            <Link
              href="/events?category=DevOps"
              className="hover:underline"
            >
              DevOps
            </Link>
          </li>

          <li>
            <Link
              href="/events?category=Cloud"
              className="hover:underline"
            >
              Cloud
            </Link>
          </li>

        </ul>

      </aside>

      <section className="min-w-0 flex-1">
        {children}
      </section>

    </div>
  );
}