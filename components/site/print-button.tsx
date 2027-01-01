"use client";

import { PrinterIcon } from "lucide-react";

export function PrintButton() {
  return (
    <button className="print" type="button" onClick={() => window.print()}>
      <PrinterIcon size={18} strokeWidth={1.65} aria-hidden="true" />
      Print or save as PDF
    </button>
  );
}
