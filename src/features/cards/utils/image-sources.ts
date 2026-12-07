/**
 * URLs candidatas para la imagen de una carta japonesa, en orden de
 * preferencia. <CardImage> prueba la siguiente si una falla.
 *
 * 1. Limitless TCG (CDN público): verificado 118/118 en M5. Sin ceros a la
 *    izquierda: M5_1_R_JP_LG.png
 * 2. TCGdex: respaldo; suele tardar en subir sets japoneses nuevos.
 *
 * Para revisar la cobertura de cada fuente: `npm run check:images`.
 */
export function japaneseCardImageSources(serie: string, setCode: string, localId: string): string[] {
  const id = localId.padStart(3, "0");
  const num = String(Number(localId));
  return [
    `https://limitlesstcg.nyc3.cdn.digitaloceanspaces.com/tpc/${setCode}/${setCode}_${num}_R_JP_LG.png`,
    `https://assets.tcgdex.net/ja/${serie}/${setCode}/${id}/high.webp`,
  ];
}
