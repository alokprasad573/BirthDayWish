"use client";

import Image from "next/image";
import { useState } from "react";

interface PortraitFrameProps {
  photoPath: string | null;
  photoAlt: string;
}

export function PortraitFrame({ photoPath, photoAlt }: PortraitFrameProps) {
  const [failedPath, setFailedPath] = useState<string | null>(null);
  const showSuppliedPhoto = Boolean(photoPath && failedPath !== photoPath);

  if (showSuppliedPhoto && photoPath) {
    return (
      <div className="mx-auto mb-6 flex justify-center">
        <div className="relative h-36 w-36 overflow-hidden rounded-full border border-[#D6B36A]/55 p-1.5 shadow-[0_0_45px_rgba(214,179,106,0.18)] sm:h-44 sm:w-44">
          <div className="relative h-full w-full overflow-hidden rounded-full bg-[#10101C]">
            <Image
              src={photoPath}
              alt={photoAlt}
              fill
              unoptimized
              sizes="(max-width: 640px) 144px, 176px"
              onError={() => setFailedPath(photoPath)}
              className="object-cover"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-[#D6B36A]/45 bg-[#10101C]/80 shadow-[0_0_40px_rgba(214,179,106,0.16)] sm:h-24 sm:w-24"
    >
      <div className="flex h-[82%] w-[82%] items-center justify-center rounded-full border border-[#D6B36A]/25">
        <span className="font-editorial text-3xl font-medium tracking-wider text-[#F5E6C8] sm:text-4xl">
          A
        </span>
      </div>
    </div>
  );
}
