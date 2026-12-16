"use client";

import { useState } from "react";

export default function QuantityPicker() {
  const [qty, setQty] = useState(0);

  return (
    <div className="mt-3 flex items-center gap-3">
      <button
        onClick={() => setQty(qty > 0 ? qty - 1 : 0)}
        className="h-8 w-8 rounded-full border border-brand-600 text-brand-600 hover:bg-brand-50"
      >
        −
      </button>
      <span className="w-6 text-center font-medium">{qty}</span>
      <button
        onClick={() => setQty(qty + 1)}
        className="h-8 w-8 rounded-full border border-brand-600 text-brand-600 hover:bg-brand-50"
      >
        +
      </button>
    </div>
  );
}
