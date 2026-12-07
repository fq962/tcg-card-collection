#!/usr/bin/env node
/**
 * Diagnóstico: revisa qué fuente de imágenes tiene cada carta de un set.
 * Córrelo en tu red (no en una que bloquee estos dominios).
 *
 *   node scripts/check-card-images.mjs <set.json> <serie>
 *   npm run check:images
 *
 * Las URLs deben coincidir con src/features/cards/utils/image-sources.ts
 */
import { readFile } from "node:fs/promises";

const [jsonPath, serie = "M"] = process.argv.slice(2);
const { set, cards } = JSON.parse(await readFile(jsonPath, "utf8"));

const SOURCES = {
  limitless: (id) =>
    `https://limitlesstcg.nyc3.cdn.digitaloceanspaces.com/tpc/${set.id}/${set.id}_${Number(id)}_R_JP_LG.png`,
  tcgdex: (id) => `https://assets.tcgdex.net/ja/${serie}/${set.id}/${id}/high.webp`,
};

async function exists(url) {
  try {
    const res = await fetch(url, { method: "HEAD", signal: AbortSignal.timeout(10_000) });
    return res.ok ? "ok" : String(res.status);
  } catch (err) {
    return `error: ${err.cause?.code ?? err.message}`;
  }
}

async function mapLimit(items, limit, fn) {
  const out = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: limit }, async () => {
      while (next < items.length) {
        const i = next++;
        out[i] = await fn(items[i]);
      }
    }),
  );
  return out;
}

console.log(`Revisando ${cards.length} cartas de ${set.id}…\n`);
const rows = await mapLimit(cards, 10, async (c) => {
  const id = c.localId.padStart(3, "0");
  const result = { id };
  for (const [name, url] of Object.entries(SOURCES)) result[name] = await exists(url(id));
  return result;
});

const names = Object.keys(SOURCES);
for (const name of names) {
  const ok = rows.filter((r) => r[name] === "ok").length;
  const errors = [...new Set(rows.filter((r) => r[name] !== "ok").map((r) => r[name]))];
  console.log(`${name.padEnd(12)} ${String(ok).padStart(3)}/${cards.length}  ${errors.length ? `(fallos: ${errors.join(", ")})` : ""}`);
}
const covered = rows.filter((r) => names.some((n) => r[n] === "ok")).length;
console.log(`\nCon al menos una imagen: ${covered}/${cards.length}`);
const missing = rows.filter((r) => !names.some((n) => r[n] === "ok")).map((r) => r.id);
if (missing.length) console.log(`Sin imagen: ${missing.join(" ")}`);
