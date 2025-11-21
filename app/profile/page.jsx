"use client";

import useStore from "../../lib/store";
import { useState, useEffect } from "react";

export default function ProfilePage() {
  const profile = useStore((s) => s.profile);
  const updateProfile = useStore((s) => s.updateProfile);
  const [form, setForm] = useState({
    username: "",
    bio: "",
    instagram: "",
    discord: "",
    city: "",
  });

  useEffect(() => {
    if (profile) setForm(profile);
  }, [profile]);

  const submit = (e) => {
    e.preventDefault();
    updateProfile(form);
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <section className="card p-4">
        <h2 className="text-lg font-bold mb-3">Your profile</h2>
        <form onSubmit={submit} className="space-y-3">
          <div>
            <div className="label">Username</div>
            <input
              className="input"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              placeholder="e.g. RX7_Sam"
              required
            />
          </div>
          <div>
            <div className="label">Bio</div>
            <textarea
              className="input min-h-[80px]"
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              placeholder="Tell folks what you drive or ride."
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <div className="label">Instagram</div>
              <input
                className="input"
                value={form.instagram}
                onChange={(e) =>
                  setForm({ ...form, instagram: e.target.value })
                }
                placeholder="@handle"
              />
            </div>
            <div>
              <div className="label">Discord</div>
              <input
                className="input"
                value={form.discord}
                onChange={(e) => setForm({ ...form, discord: e.target.value })}
                placeholder="name#1234"
              />
            </div>
          </div>
          <div>
            <div className="label">City / Region</div>
            <input
              className="input"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              placeholder="e.g. Austin, TX"
            />
          </div>
          <button className="btn" type="submit">
            Save profile
          </button>
        </form>
      </section>

      <section className="card p-4 space-y-2">
        <h2 className="text-lg font-bold mb-3">Connect</h2>
        <div className="text-white/80">
          Share your handle when you post. Friends can DM on Instagram or add on
          Discord. Meetups include location links to navigate.
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <a
            className="btn"
            href={`https://instagram.com/${form.instagram?.replace("@", "")}`}
            target="_blank"
          >
            Open Instagram
          </a>
          <a className="btn" href="https://discord.com/app" target="_blank">
            Open Discord
          </a>
        </div>
      </section>
    </div>
  );
}

