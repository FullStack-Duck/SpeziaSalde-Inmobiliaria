"use client";

import Image from "next/image";
import { useState } from "react";

export function PropertyGallery({ images, alt }: { images: string[]; alt: string }) {
  const [selected, setSelected] = useState(0);
  const current = images[Math.min(selected, images.length - 1)] ?? images[0];

  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-slate-200">
        <Image
          src={current}
          alt={alt}
          fill
          priority
          sizes="(min-width: 1024px) 720px, 100vw"
          unoptimized={current.startsWith("/uploads/")}
          className="object-cover"
        />
      </div>
      {images.length > 1 ? (
        <ul className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6">
          {images.map((src, index) => (
            <li key={`${src}-${index}`}>
              <button
                type="button"
                onClick={() => setSelected(index)}
                aria-label={`Foto ${index + 1}`}
                aria-current={index === selected ? "true" : undefined}
                className={`relative block aspect-[16/10] w-full overflow-hidden rounded-lg ${
                  index === selected ? "ring-2 ring-navy" : "ring-1 ring-[#d5dbe3]"
                }`}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="120px"
                  unoptimized={src.startsWith("/uploads/")}
                  className="object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
