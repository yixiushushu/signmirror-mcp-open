import { shuffle, createReplayEntropy, type EntropySource } from "./rng.js";
import { LENORMAND_CARDS, LENORMAND_SPREADS_BY_ID, type LenormandSpreadDef } from "../data/lenormand.js";
import { lenormandPairUrl, lenormandCardCombinationsUrl } from "../data/canonical-links.js";

function resolveSpread(spread: string | LenormandSpreadDef): LenormandSpreadDef {
  const result = typeof spread === "string" ? LENORMAND_SPREADS_BY_ID.get(spread) : spread;
  if (!result) throw new RangeError("Unknown Lenormand spread.");
  return result;
}
export function getLenormandPositions(spread: string | LenormandSpreadDef, count = 3): string[] {
  const definition = resolveSpread(spread);
  const size = definition.id === "custom" ? Math.max(1, Math.min(12, Number.isNaN(count) ? 3 : Math.trunc(count))) : definition.count!;
  return definition.positions ? [...definition.positions] : Array.from({ length: size }, (_, i) => `Position ${i+1}`);
}
export function shuffleLenormand(entropy?: EntropySource) { return shuffle(LENORMAND_CARDS, entropy); }
export function drawLenormand(spreadId = "line3", count?: number, entropy?: EntropySource) {
  const spread = resolveSpread(spreadId);
  const positions = getLenormandPositions(spread, count);
  const cards = shuffleLenormand(entropy).slice(0, positions.length).map((card, index) => ({ ...card, position: positions[index], index, url: lenormandCardCombinationsUrl(card.slug) }));
  const adjacentPairs = cards.slice(0, -1).map((a, i) => {
    const b = cards[i+1];
    return { orderedPair: [a, b] as const, reversedOrder: [b, a] as const, canonicalUrl: lenormandPairUrl(a, b) };
  });
  return { spreadId: spread.id, spread, positions, cards, ...(cards.length >= 2 ? { adjacentPairs } : {}) };
}
export function replayLenormandFromSeed(seedHex: string, spreadId = "line3", count?: number) {
  return drawLenormand(spreadId, count, createReplayEntropy(seedHex));
}
export function resolveLenormandCard(input: number | string) {
  const normalized = typeof input === "string" ? input.trim().toLowerCase() : input;
  const card = LENORMAND_CARDS.find(card => typeof normalized === "number" ? card.id === normalized : card.slug.toLowerCase() === normalized || card.name.toLowerCase() === normalized || card.nameZh === normalized || String(card.id) === normalized);
  if (!card) throw new RangeError("Unknown Lenormand card.");
  return card;
}
export function inspectLenormandPair(first: number | string, second: number | string) {
  const firstCard = resolveLenormandCard(first), secondCard = resolveLenormandCard(second);
  const canonical_pair_url = lenormandPairUrl(firstCard, secondCard);
  return {
    ordered_pair: [firstCard, secondCard] as const, reversed_pair: [secondCard, firstCard] as const,
    role_structure: { topic_card: firstCard, modifier_card: secondCard },
    orientation_note: "Input order matters: the first card is the topic and the second modifies it. Reversing the pair changes the semantic emphasis and roles, even though both orders share the same canonical pair URL.",
    canonical_pair_url, first_card_index_url: lenormandCardCombinationsUrl(firstCard.slug), second_card_index_url: lenormandCardCombinationsUrl(secondCard.slug),
  };
}
