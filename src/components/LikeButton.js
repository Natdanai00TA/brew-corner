"use client";

import { useState } from "react";

export default function LikeButton() {
  const [likes, setLikes] = useState(0);

  return (
    <button
      onClick={() => setLikes(likes + 1)}
      className="mt-3 text-sm text-brand-600 hover:text-brand-700"
    >
      ♥ ถูกใจ {likes}
    </button>
  );
}
