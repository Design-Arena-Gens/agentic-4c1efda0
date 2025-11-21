"use client";

import MeetupForm from "../../components/MeetupForm";
import MeetupCard from "../../components/MeetupCard";
import useStore from "../../lib/store";

export default function MeetupsPage() {
  const meetups = useStore((s) => s.meetups);

  return (
    <div className="space-y-6">
      <section className="card p-4">
        <h2 className="text-lg font-bold mb-3">Create a meetup</h2>
        <MeetupForm />
      </section>
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">Upcoming meetups</h2>
          <span className="text-white/60 text-sm">
            {meetups.length} {meetups.length === 1 ? "meetup" : "meetups"}
          </span>
        </div>
        <div className="grid gap-4">
          {meetups
            .slice()
            .sort((a, b) => new Date(a.datetimeISO) - new Date(b.datetimeISO))
            .map((m) => (
              <MeetupCard key={m.id} meetup={m} />
            ))}
          {meetups.length === 0 && (
            <div className="card p-6 text-white/70">
              No meetups yet. Create one and invite the squad!
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

