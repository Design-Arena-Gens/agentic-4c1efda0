"use client";

import useStore from "../lib/store";

export default function PostCard({ post }) {
  const likePost = useStore((s) => s.likePost);

  return (
    <article className="card overflow-hidden">
      {post.photoDataUrl && (
        <img
          src={post.photoDataUrl}
          alt={`${post.specs.make} ${post.specs.model}`}
          className="w-full h-64 object-cover"
        />
      )}
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold">
            {post.specs.year ? `${post.specs.year} ` : ""}
            {post.specs.make} {post.specs.model}
            <span className="ml-2 text-xs px-2 py-1 rounded bg-white/10 text-white/80 uppercase">
              {post.vehicleType}
            </span>
          </h3>
          <div className="text-white/60 text-sm">
            by <span className="font-semibold">{post.authorName}</span>
            {post.authorCity ? ` ? ${post.authorCity}` : ""}
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-1 text-sm">
          {post.specs.engine && (
            <SpecVal label="Engine" value={post.specs.engine} />
          )}
          {post.specs.horsepower && (
            <SpecVal label="HP" value={post.specs.horsepower} />
          )}
          {post.specs.torque && (
            <SpecVal label="Torque" value={post.specs.torque} />
          )}
          {post.specs.drivetrain && (
            <SpecVal label="Drivetrain" value={post.specs.drivetrain} />
          )}
        </div>
        {post.mods?.length > 0 && (
          <div>
            <div className="label">Mods</div>
            <ul className="list-disc list-inside text-white/90">
              {post.mods.map((m, i) => (
                <li key={i}>{m}</li>
              ))}
            </ul>
          </div>
        )}
        {post.description && (
          <p className="text-white/90">{post.description}</p>
        )}
        <div className="flex items-center justify-between">
          <div className="text-white/70 text-sm">
            {post.location?.name && (
              <>
                <span className="mr-2">?? {post.location.name}</span>
                <a
                  className="text-accent underline"
                  href={`https://www.openstreetmap.org/search?query=${encodeURIComponent(
                    post.location.name
                  )}`}
                  target="_blank"
                >
                  Open map
                </a>
              </>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              className="btn px-3 py-1"
              onClick={() => likePost(post.id)}
              aria-label="Like"
              type="button"
            >
              ?? {post.likes}
            </button>
            {post.authorInstagram && (
              <a
                className="btn px-3 py-1"
                href={`https://instagram.com/${post.authorInstagram.replace(
                  "@",
                  ""
                )}`}
                target="_blank"
              >
                IG
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

function SpecVal({ label, value }) {
  return (
    <div className="text-white/80">
      <span className="text-white/50">{label}:</span> {value}
    </div>
  );
}

