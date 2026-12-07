"use client";

import { useTilt } from "../hooks/use-tilt";
import type { Card } from "../types";
import { isFlashy } from "../utils/rarity-style";
import styles from "./card-3d.module.css";
import { CardImage } from "./card-image";

/**
 * Carta grande con:
 *  - animación de entrada girando (se ve el reverso durante el giro)
 *  - inclinación 3D que sigue al cursor / dedo
 *  - brillo especular y, en rarezas altas, reflejo holo
 */
export function Card3D({ card }: { card: Card }) {
  const { ref, handlers } = useTilt<HTMLDivElement>();

  return (
    <div className={styles.stage}>
      <div className={styles.reveal}>
        <div
          ref={ref}
          {...handlers}
          className={styles.tilt}
          data-type={card.types?.[0] ?? "trainer"}
          data-holo={isFlashy(card.rarity) || undefined}
        >
          <div className={`${styles.face} ${styles.front}`}>
            <CardImage
              sources={card.images}
              alt={card.name}
              sizes="(min-width: 640px) 380px, 80vw"
              priority
            />
            <div className={styles.holo} aria-hidden />
            <div className={styles.glare} aria-hidden />
          </div>
          <div className={`${styles.face} ${styles.back}`} aria-hidden>
            <span className={styles.backLogo}>TCG</span>
          </div>
        </div>
      </div>
    </div>
  );
}
