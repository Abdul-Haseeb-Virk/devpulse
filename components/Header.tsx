import Link from "next/link";
import SearchBar from "./SearchBar";

export default function Header() {
  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">

        <Link
          href="/"
          className="text-2xl font-bold text-gray-900"
        >
          DevPulse
        </Link>

        <nav className="flex items-center gap-6">
          <Link href="/" className="hover:text-gray-600">
            Home
          </Link>

          <Link href="/events" className="hover:text-gray-600">
            Events
          </Link>
        </nav>

      </div>
    </header>
  );
}