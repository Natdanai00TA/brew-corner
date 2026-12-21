"use client";

import { useState } from "react";

export default function QuantityPicker() {
  const [qty, setQty] = useState(0);

  return (
    <div className="inline-flex items-center border border-brand-900/18 bg-brand-50/60 divide-x divide-brand-900/15">
      <button
        onClick={() => setQty(qty > 0 ? qty - 1 : 0)}
        aria-label="ลดจำนวน"
        className="flex h-8 w-8 items-center justify-center text-sm font-normal text-brand-900 transition-colors hover:bg-brand-900 hover:text-brand-50 cursor-pointer"
      >
        −
      </button>
      <span className="flex h-8 w-9 items-center justify-center text-xs font-medium text-brand-900">
        {qty}
      </span>
      <button
        onClick={() => setQty(qty + 1)}
        aria-label="เพิ่มจำนวน"
        className="flex h-8 w-8 items-center justify-center text-sm font-normal text-brand-900 transition-colors hover:bg-brand-900 hover:text-brand-50 cursor-pointer"
      >
        +
      </button>
    </div>
  );
}
