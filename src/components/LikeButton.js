"use client";

import { useState } from "react";

export default function LikeButton() {
  const [likes, setLikes] = useState(0);

  return (
    <button
      onClick={() => setLikes(likes + 1)}
      className={`inline-flex items-center gap-1.5 text-xs font-normal tracking-wide transition-colors cursor-pointer ${
        likes > 0
          ? "text-accent font-medium"
          : "text-stone-500 hover:text-brand-900"
      }`}
    >
      <span className="text-sm leading-none">{likes > 0 ? "♥" : "♡"}</span>
      <span>ถูกใจ {likes}</span>
    </button>
  );
}
