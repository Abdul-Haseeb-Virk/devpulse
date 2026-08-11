import Link from "next/link";
import RSVPButton from "@/components/RSVPButton";
import { events } from "@/lib/events";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <section className="mx-auto max-w-6xl px-6 py-20 text-center">
        <h1 className="text-5xl font-bold text-gray-900">
          Welcome to DevPulse
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
          Discover developer conferences, meetups, and technology
          events happening around the world.
        </p>

        <Link
          href="/events"
          className="mt-8 inline-block rounded-lg bg-black px-6 py-3 font-semibold text-white"
        >
          Explore Events
        </Link>
      </section>
    </main>
  );
}