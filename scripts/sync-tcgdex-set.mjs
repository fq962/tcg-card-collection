#!/usr/bin/env node
/**
 * Genera un snapshot JSON de un set japonés a partir de la base de datos
 * pública de TCGdex (github.com/tcgdex/cards-database, carpeta data-asia).
 * Los nombres en inglés de los Pokémon se resuelven con PokeAPI vía dexId.
 *
 * Uso:
 *   node scripts/sync-tcgdex-set.mjs <serie> <setId> <salida.json> [nombres.json]
 *   node scripts/sync-tcgdex-set.mjs M M5 src/features/cards/data/sets/m5.json
 *
 * Los archivos .ts de TCGdex se leen como TEXTO (regex); nunca se ejecutan.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const [serie, setId, outPath, namesPath] = process.argv.slice(2);
if (!serie || !setId || !outPath) {
  console.error("Uso: node scripts/sync-tcgdex-set.mjs <serie> <setId> <salida.json>");
  process.exit(1);
}

const REPO = "tcgdex/cards-database";
const BRANCH = "master";
const RAW = `https://raw.githubusercontent.com/${REPO}/${BRANCH}/data-asia/${serie}`;
const CONTENTS = `https://api.github.com/repos/${REPO}/contents/data-asia/${serie}/${setId}?ref=${BRANCH}`;

async function get(url, as = "text") {
  const res = await fetch(url, { signal: AbortSignal.timeout(20_000) });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return as === "json" ? res.json() : res.text();
}

async function mapLimit(items, limit, fn) {
  const out = new Array(items.length);
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const i = next++;
      out[i] = await fn(items[i], i);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return out;
}

/** Campo de primer nivel (una tabulación de indentación). Acepta ' o ". */
const Q = `["']`;
const STR = `${Q}([^"']+)${Q}`;
const re = (pattern) => new RegExp(pattern.replaceAll("STR", STR), "m");
const field = (src, pattern) => src.match(re(pattern))?.[1];
const list = (raw) =>
  raw ? [...raw.matchAll(/["']([^"']+)["']|(\d+)/g)].map((m) => m[1] ?? Number(m[2])) : [];

function parseCard(src) {
  return {
    nameJa: field(src, "^\\tname: \\{\\s*ja: STR"),
    category: field(src, "^\\tcategory: STR"),
    rarity: field(src, "^\\trarity: STR"),
    types: list(field(src, "^\\ttypes: \\[([^\\]]*)\\]")),
    dexId: list(field(src, "^\\tdexId: \\[([^\\]]*)\\]")),
    suffix: field(src, "^\\tsuffix: STR"),
    hp: Number(field(src, "^\\thp: (\\d+)")) || undefined,
    illustrator: field(src, "^\\tillustrator: STR"),
  };
}

/** dexId → { en, ja } usando PokeAPI. */
async function speciesNames(dexIds) {
  const unique = [...new Set(dexIds)];
  const entries = await mapLimit(unique, 6, async (id) => {
    try {
      const data = await get(`https://pokeapi.co/api/v2/pokemon-species/${id}`, "json");
      const pick = (lang) => data.names.find((n) => n.language.name === lang)?.name;
      return [id, { en: pick("en"), ja: pick("ja-Hrkt") ?? pick("ja") }];
    } catch (err) {
      console.warn(`  ! PokeAPI ${id}: ${err.message}`);
      return [id, undefined];
    }
  });
  return new Map(entries);
}

/**
 * Traduce el nombre japonés de una carta Pokémon al inglés reemplazando el
 * nombre de la especie y los afijos conocidos. Devuelve undefined si queda
 * algún carácter japonés sin traducir.
 */
function englishName(card, species) {
  if (!card.dexId.length) return undefined;
  let name = card.nameJa;
  for (const id of card.dexId) {
    const s = species.get(id);
    if (s?.ja && s?.en) name = name.replace(s.ja, ` ${s.en} `);
  }
  name = name
    .replace(/^メガ/, "Mega ")
    .replace(/ex$/i, " ex")
    .replace(/\s+/g, " ")
    .trim();
  return /[぀-ヿ一-龯]/.test(name) ? undefined : name;
}

/** Traducciones manuales japonés → inglés (Entrenadores, Energías…). */
const nameOverrides = namesPath ? JSON.parse(await readFile(namesPath, "utf8")) : {};

console.log(`→ Descargando lista de ${serie}/${setId}…`);
const [setSrc, files] = await Promise.all([
  get(`${RAW}/${setId}.ts`),
  get(CONTENTS, "json"),
]);
const official = Number(field(setSrc, "official: (\\d+)"));
const setNameJa = field(setSrc, "name: \\{\\s*ja: STR");
const releaseDate = field(setSrc, "releaseDate: \\{\\s*ja: STR");

const cardFiles = files
  .map((f) => f.name)
  .filter((n) => /^\d+\.ts$/.test(n))
  .sort();

console.log(`→ Descargando ${cardFiles.length} cartas…`);
const parsed = await mapLimit(cardFiles, 8, async (file) => {
  const localId = file.replace(/\.ts$/, "");
  return { localId, ...parseCard(await get(`${RAW}/${setId}/${file}`)) };
});

console.log("→ Resolviendo nombres en inglés (PokeAPI)…");
const species = await speciesNames(parsed.flatMap((c) => c.dexId));

const cards = parsed.map((c) => ({
  localId: c.localId,
  number: `${c.localId.padStart(3, "0")}/${String(official).padStart(3, "0")}`,
  name: nameOverrides[c.nameJa] ?? englishName(c, species) ?? c.nameJa,
  nameJa: c.nameJa,
  category: c.category,
  rarity: c.rarity,
  types: c.types,
  dexId: c.dexId,
  hp: c.hp,
  illustrator: c.illustrator,
}));

const snapshot = {
  source: `https://github.com/${REPO}/tree/${BRANCH}/data-asia/${serie}/${setId}`,
  syncedAt: new Date().toISOString().slice(0, 10),
  set: { id: setId, serie, nameJa: setNameJa, releaseDate, official, total: cards.length },
  cards,
};

await mkdir(dirname(outPath), { recursive: true });
await writeFile(outPath, JSON.stringify(snapshot, null, 2) + "\n");

const untranslated = cards.filter((c) => c.name === c.nameJa);
console.log(`✓ ${cards.length} cartas → ${outPath}`);
console.log(`  ${untranslated.length} sin nombre en inglés (Entrenadores/Energías o formas especiales).`);
