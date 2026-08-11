"use client";

import { useState } from "react";

interface RSVPButtonProps {
  initialCount: number;
}

export default function RSVPButton({
  initialCount,
}: RSVPButtonProps) {
  const [attending, setAttending] = useState(false);

  const [count, setCount] = useState(initialCount);

  function handleRSVP() {
    if (attending) {
      setCount(count - 1);
      setAttending(false);
    } else {
      setCount(count + 1);
      setAttending(true);
    }
  }

  return (
    <div className="text-center">

      <p className="mb-2 text-sm text-gray-600">
        {count} attending
      </p>

      <button
        onClick={handleRSVP}
        className="rounded-lg bg-black px-4 py-2 text-white"
      >
        {attending ? "✓ Attending" : "RSVP"}
      </button>

    </div>
  );
}