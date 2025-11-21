"use client";

import PostForm from "../components/PostForm";
import PostCard from "../components/PostCard";
import useStore from "../lib/store";

export default function HomePage() {
  const posts = useStore((s) => s.posts);

  return (
    <div className="space-y-6">
      <section className="card p-4">
        <h2 className="text-lg font-bold mb-3">Share your ride</h2>
        <PostForm />
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">Latest posts</h2>
          <span className="text-white/60 text-sm">
            {posts.length} {posts.length === 1 ? "post" : "posts"}
          </span>
        </div>
        <div className="grid gap-4">
          {posts
            .slice()
            .sort((a, b) => b.createdAt - a.createdAt)
            .map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          {posts.length === 0 && (
            <div className="card p-6 text-white/70">
              No posts yet. Be the first to share your car or bike!
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

