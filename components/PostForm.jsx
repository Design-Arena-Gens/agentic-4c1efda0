"use client";

import { useState } from "react";
import useStore from "../lib/store";

const initialSpecs = {
  make: "",
  model: "",
  year: "",
  engine: "",
  horsepower: "",
  torque: "",
  drivetrain: "",
};

export default function PostForm() {
  const addPost = useStore((s) => s.addPost);
  const profile = useStore((s) => s.profile);
  const [vehicleType, setVehicleType] = useState("car");
  const [specs, setSpecs] = useState(initialSpecs);
  const [modsText, setModsText] = useState("");
  const [description, setDescription] = useState("");
  const [locationName, setLocationName] = useState("");
  const [photoDataUrl, setPhotoDataUrl] = useState("");

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setPhotoDataUrl(reader.result.toString());
    };
    reader.readAsDataURL(file);
  };

  const submit = (e) => {
    e.preventDefault();
    const mods = modsText
      .split("\n")
      .map((m) => m.trim())
      .filter(Boolean);
    addPost({
      vehicleType,
      specs,
      mods,
      description,
      location: { name: locationName },
      photoDataUrl,
      authorName: profile?.username || "anonymous",
      authorInstagram: profile?.instagram || "",
      authorCity: profile?.city || "",
    });
    setVehicleType("car");
    setSpecs(initialSpecs);
    setModsText("");
    setDescription("");
    setLocationName("");
    setPhotoDataUrl("");
    e.target.reset();
  };

  return (
    <form onSubmit={submit} className="grid gap-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div>
          <div className="label">Vehicle type</div>
          <select
            className="input"
            value={vehicleType}
            onChange={(e) => setVehicleType(e.target.value)}
          >
            <option value="car">Car</option>
            <option value="bike">Bike</option>
            <option value="truck">Truck</option>
          </select>
        </div>
        <div>
          <div className="label">Make</div>
          <input
            className="input"
            value={specs.make}
            onChange={(e) => setSpecs({ ...specs, make: e.target.value })}
            placeholder="Nissan"
            required
          />
        </div>
        <div>
          <div className="label">Model</div>
          <input
            className="input"
            value={specs.model}
            onChange={(e) => setSpecs({ ...specs, model: e.target.value })}
            placeholder="R34"
            required
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <div>
          <div className="label">Year</div>
          <input
            className="input"
            value={specs.year}
            onChange={(e) => setSpecs({ ...specs, year: e.target.value })}
            placeholder="1999"
          />
        </div>
        <div>
          <div className="label">Engine</div>
          <input
            className="input"
            value={specs.engine}
            onChange={(e) => setSpecs({ ...specs, engine: e.target.value })}
            placeholder="RB26DETT"
          />
        </div>
        <div>
          <div className="label">Horsepower (hp)</div>
          <input
            className="input"
            value={specs.horsepower}
            onChange={(e) =>
              setSpecs({ ...specs, horsepower: e.target.value })
            }
            placeholder="500"
          />
        </div>
        <div>
          <div className="label">Drivetrain</div>
          <input
            className="input"
            value={specs.drivetrain}
            onChange={(e) =>
              setSpecs({ ...specs, drivetrain: e.target.value })
            }
            placeholder="AWD / RWD / FWD"
          />
        </div>
      </div>

      <div>
        <div className="label">Mods (one per line)</div>
        <textarea
          className="input min-h-[90px]"
          value={modsText}
          onChange={(e) => setModsText(e.target.value)}
          placeholder="Coilovers&#10;Aftermarket exhaust&#10;ECU tune"
        />
      </div>

      <div>
        <div className="label">Description</div>
        <textarea
          className="input min-h-[80px]"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Build story, future plans, etc."
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <div className="label">Photo</div>
          <input className="input" type="file" accept="image/*" onChange={onFile} />
        </div>
        <div>
          <div className="label">Location name</div>
          <input
            className="input"
            value={locationName}
            onChange={(e) => setLocationName(e.target.value)}
            placeholder="e.g. Caffeine & Octane, Pier 39, etc."
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button type="submit" className="btn">
          Post
        </button>
        <span className="text-white/60 text-sm">
          Posting as <strong>{profile?.username || "anonymous"}</strong>
        </span>
      </div>
    </form>
  );
}

