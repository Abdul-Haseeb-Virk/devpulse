import Link from "next/link";
import RSVPButton from "@/components/RSVPButton";
import { events } from "@/lib/events";

async function getEvents() {
  return events;
}

export default async function EventsPage() {
  const eventList = await getEvents();

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">

      <h1 className="text-4xl font-bold">
        Upcoming Tech Events
      </h1>

      <p className="mt-3 text-gray-600">
        Find conferences and meetups for developers.
      </p>

      <div className="mt-8 grid gap-6">

        {eventList.map((event) => (
          <article
            key={event.id}
            className="rounded-xl border bg-white p-6 shadow-sm"
          >

            {/* Event Category */}
            <span className="rounded-full bg-gray-100 px-3 py-1 text-sm">
              {event.category}
            </span>

            {/* Event Title */}
            <h2 className="mt-4 text-2xl font-bold">
              {event.title}
            </h2>

            {/* Event Description */}
            <p className="mt-3 text-gray-600">
              {event.description}
            </p>

            {/* Event Information */}
            <div className="mt-4 space-y-1 text-sm">
              <p>📅 {event.date}</p>
              <p>📍 {event.location}</p>
              <p>👤 {event.speaker}</p>
            </div>

            {/* RSVP + Details */}
            <div className="mt-5 flex items-center justify-between">

              <RSVPButton
                initialCount={event.rsvpCount}
              />

              <Link
                href={`/events/${event.id}`}
                className="font-semibold underline"
              >
                View Details →
              </Link>

            </div>

          </article>
        ))}

      </div>
    </div>
  );
}