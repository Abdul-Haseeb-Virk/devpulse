export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-12">

      <div className="h-10 w-72 animate-pulse rounded bg-gray-200" />

      <div className="mt-4 h-5 w-96 animate-pulse rounded bg-gray-200" />

      <div className="mt-8 space-y-6">

        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="animate-pulse rounded-xl border p-6"
          >

            <div className="h-5 w-24 rounded bg-gray-200" />

            <div className="mt-4 h-8 w-3/4 rounded bg-gray-200" />

            <div className="mt-4 h-4 w-full rounded bg-gray-200" />

            <div className="mt-2 h-4 w-2/3 rounded bg-gray-200" />

          </div>
        ))}

      </div>
    </div>
  );
}