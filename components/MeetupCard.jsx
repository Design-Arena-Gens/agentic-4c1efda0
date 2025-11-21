"use client";

export default function MeetupCard({ meetup }) {
  const date = meetup.datetimeISO
    ? new Date(meetup.datetimeISO)
    : null;
  const dateStr = date
    ? date.toLocaleString(undefined, {
        weekday: "short",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "TBD";

  return (
    <article className="card p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold">{meetup.title}</h3>
        <div className="text-white/60 text-sm">
          by <span className="font-semibold">{meetup.hostName}</span>
        </div>
      </div>
      <div className="grid gap-2 mt-2 md:grid-cols-3">
        <Info label="When" value={dateStr} />
        <Info
          label="Where"
          value={
            meetup.location?.name ? (
              <span className="inline-flex items-center gap-2">
                {meetup.location.name}
                <a
                  className="text-accent underline"
                  href={`https://www.openstreetmap.org/search?query=${encodeURIComponent(
                    meetup.location.name
                  )}`}
                  target="_blank"
                >
                  Open map
                </a>
              </span>
            ) : (
              "TBD"
            )
          }
        />
        <Info label="Posted" value={new Date(meetup.createdAt).toLocaleString()} />
      </div>
      {meetup.description && (
        <p className="text-white/90 mt-3">{meetup.description}</p>
      )}
    </article>
  );
}

function Info({ label, value }) {
  return (
    <div className="text-white/80">
      <span className="text-white/50">{label}:</span> {value}
    </div>
  );
}

