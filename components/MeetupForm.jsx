"use client";

import { useState } from "react";
import useStore from "../lib/store";

export default function MeetupForm() {
  const addMeetup = useStore((s) => s.addMeetup);
  const profile = useStore((s) => s.profile);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [datetimeISO, setDatetimeISO] = useState("");
  const [locationName, setLocationName] = useState("");

  const submit = (e) => {
    e.preventDefault();
    addMeetup({
      title,
      description,
      datetimeISO,
      location: { name: locationName },
      hostName: profile?.username || "anonymous",
    });
    setTitle("");
    setDescription("");
    setDatetimeISO("");
    setLocationName("");
  };

  return (
    <form onSubmit={submit} className="grid gap-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <div className="label">Title</div>
          <input
            className="input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Cars & Coffee"
            required
          />
        </div>
        <div>
          <div className="label">Date & time</div>
          <input
            className="input"
            type="datetime-local"
            value={datetimeISO}
            onChange={(e) => setDatetimeISO(e.target.value)}
            required
          />
        </div>
      </div>
      <div>
        <div className="label">Location</div>
        <input
          className="input"
          value={locationName}
          onChange={(e) => setLocationName(e.target.value)}
          placeholder="Address or spot name"
          required
        />
      </div>
      <div>
        <div className="label">Details</div>
        <textarea
          className="input min-h-[80px]"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Parking, rules, what to bring, etc."
        />
      </div>
      <div className="flex items-center gap-3">
        <button className="btn" type="submit">
          Create meetup
        </button>
        <span className="text-white/60 text-sm">
          Hosting as <strong>{profile?.username || "anonymous"}</strong>
        </span>
      </div>
    </form>
  );
}

