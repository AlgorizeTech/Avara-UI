"use client";

import { QrCodeGenerator } from "@/components/custom/blocks/QrCodeGeneratorBlock";
import { QrCodeReader } from "@/components/custom/blocks/QrCodeReaderBlock";
import { QrCodeStudio } from "@/components/custom/blocks/QrCodeStudioBlock";

const tiles = [
  { shape: "square", size: 112, level: "M" },
  { shape: "rounded", size: 144, level: "Q" },
  { shape: "dots", size: 176, level: "H" },
] as const;

export default function QrCodeDemo({
  example = "studio",
}: {
  example?: "studio" | "gallery" | "reader";
}) {
  if (example === "gallery") {
    return (
      <div className="w-full">
        <div className="mx-auto w-full max-w-2xl p-4 sm:p-6 md:p-8">
          <div className="flex flex-wrap items-end justify-center gap-4 sm:gap-6">
            {tiles.map((t) => (
              <div key={t.shape} className="flex flex-col items-center gap-3">
                <div className="rounded-[1.25rem] bg-card p-3 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]">
                  <QrCodeGenerator
                    value="https://example.com"
                    size={t.size}
                    shape={t.shape}
                    level={t.level}
                    bgColor="transparent"
                    fgColor="currentColor"
                    className="text-primary"
                  />
                </div>
                <span className="text-xs text-muted-foreground">
                  {t.shape} · level {t.level}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (example === "reader") {
    return (
      <div className="w-full">
        <div className="mx-auto w-full max-w-xl p-4 sm:p-6 md:p-8">
          <QrCodeReader onRead={(data) => console.log("Scanned QR:", data)} />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-4xl p-4 sm:p-6 md:p-8">
        <QrCodeStudio />
      </div>
    </div>
  );
}
