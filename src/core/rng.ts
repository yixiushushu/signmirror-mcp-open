export type EntropySource = (target: Uint32Array) => void;
export type Coin = 2 | 3;
export type LineValue = 6 | 7 | 8 | 9;
export interface CoinRoll { coins: [Coin, Coin, Coin]; value: LineValue; isChanging: boolean }
export interface SeedProof { seed: string; sha256: string }
const webEntropy: EntropySource = target => { globalThis.crypto.getRandomValues(target); };
const hexWord = (word: number) => word.toString(16).padStart(8, "0");
export function generateTrueRandomArray(length: number, entropy: EntropySource = webEntropy): Uint32Array {
  if (!Number.isSafeInteger(length) || length < 0) throw new RangeError("Invalid entropy array length.");
  const result = new Uint32Array(length);
  for (let i = 0; i < length; i += 16_384) entropy(result.subarray(i, Math.min(length, i + 16_384)));
  return result;
}
export function randomInt(max: number, entropy?: EntropySource): number {
  if (!Number.isInteger(max) || max < 1 || max > 2 ** 32) throw new RangeError("max must be an integer in [1, 2^32].");
  const limit = Math.floor(2 ** 32 / max) * max;
  let word: number;
  do { word = generateTrueRandomArray(1, entropy)[0]; } while (word >= limit);
  return word % max;
}
export function shuffle<T>(items: readonly T[], entropy?: EntropySource): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = randomInt(i + 1, entropy);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
export function rollIChingLine(entropy?: EntropySource): CoinRoll {
  const coins = Array.from(generateTrueRandomArray(3, entropy), word => word % 2 === 0 ? 3 : 2) as [Coin, Coin, Coin];
  const value = coins.reduce<number>((sum, coin) => sum + coin, 0) as LineValue;
  return { coins, value, isChanging: value === 6 || value === 9 };
}
export function generateSeed(entropy?: EntropySource): string { return Array.from(generateTrueRandomArray(4, entropy), hexWord).join(""); }
export async function hashSeed(seed: string): Promise<string> {
  const digest = await globalThis.crypto.subtle.digest("SHA-256", new TextEncoder().encode(seed));
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
}
export async function verifySeedHash(seed: string, expectedSha256: string): Promise<boolean> {
  return /^[a-f0-9]{64}$/i.test(expectedSha256) && await hashSeed(seed) === expectedSha256.toLowerCase();
}
export function createEntropyTrace(source: EntropySource = webEntropy) {
  const words: string[] = [];
  const entropy: EntropySource = target => {
    for (let i = 0; i < target.length; i += 16_384) source(target.subarray(i, i + 16_384));
    words.push(...Array.from(target, hexWord));
  };
  const seed = () => words.join("");
  return { entropy, seed, async proof(): Promise<SeedProof> { const recorded = seed(); return { seed: recorded, sha256: await hashSeed(recorded) }; } };
}
export function parseSeedHex(seedHex: string): Uint32Array {
  if (!seedHex.length || seedHex.length % 8 !== 0 || !/^[a-f0-9]+$/i.test(seedHex)) throw new RangeError("Seed must contain complete eight-digit hex words.");
  return Uint32Array.from(seedHex.match(/.{8}/g)!, word => Number.parseInt(word, 16));
}
export function createReplayEntropy(seedHex: string): EntropySource {
  const words = parseSeedHex(seedHex); let offset = 0;
  return target => {
    if (offset + target.length > words.length) throw new RangeError("Recorded entropy seed exhausted during replay.");
    target.set(words.subarray(offset, offset + target.length)); offset += target.length;
  };
}
