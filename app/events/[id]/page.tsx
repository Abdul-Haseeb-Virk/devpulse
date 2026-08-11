import Link from "next/link";
import { events } from "@/lib/events";

export default async function EventDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const event = events.find((item) => item.id === id);

  if (!event) {
    return (
      <div className="py-12">
        <h1 className="text-3xl font-bold">
          Event Not Found
        </h1>

        <Link
          href="/events"
          className="mt-4 inline-block underline"
        >
          ← Back to Events
        </Link>
      </div>
    );
  }

  return (
    <article className="py-8">

      <Link
        href="/events"
        className="text-sm underline"
      >
        ← Back to Events
      </Link>

      <div className="mt-6">

        <span className="rounded-full bg-gray-100 px-3 py-1 text-sm">
          {event.category}
        </span>

        <h1 className="mt-4 text-4xl font-bold">
          {event.title}
        </h1>

        <p className="mt-5 text-lg text-gray-600">
          {event.description}
        </p>

      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">

        <div className="rounded-xl border p-6">

          <h2 className="text-xl font-bold">
            Speaker
          </h2>

          <p className="mt-4 text-lg font-semibold">
            {event.speaker}
          </p>

          <p className="mt-2 text-gray-600">
            {event.speakerBio}
          </p>

        </div>

        <div className="rounded-xl border p-6">

          <h2 className="text-xl font-bold">
            Event Information
          </h2>

          <div className="mt-4 space-y-2">
            <p>📅 {event.date}</p>
            <p>📍 {event.location}</p>
            <p>👥 {event.rsvpCount} people attending</p>
          </div>

        </div>

      </div>

      <div className="mt-8 rounded-xl border p-6">

        <h2 className="text-xl font-bold">
          Venue Map
        </h2>

        <div className="mt-4 flex h-64 items-center justify-center rounded-lg bg-gray-100">
          <p className="text-gray-500">
            📍 Map: {event.location}
          </p>
        </div>

      </div>

    </article>
  );
}