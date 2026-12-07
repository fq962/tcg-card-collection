"use client";

import Image from "next/image";
import { useState } from "react";
import { CardsIcon } from "@/components/icons";

const GRID_SIZES = "(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw";

/** Imagen de carta con placeholder si no hay URL o si falla la carga. */
export function CardImage({
  src,
  alt,
  sizes = GRID_SIZES,
  priority,
}: {
  src?: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-2 text-foreground/40">
        <CardsIcon className="size-8" />
        <span>Sin imagen</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      // El navegador la pide directo a la CDN: el servidor no necesita acceso.
      unoptimized
      priority={priority}
      sizes={sizes}
      draggable={false}
      className="object-cover select-none"
      onError={() => setFailed(true)}
    />
  );
}
