import { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";
import { assembleHexagram, castIChing, replayIChingFromSeed } from "./core/iching.js";
import { drawLenormand, inspectLenormandPair, replayLenormandFromSeed } from "./core/lenormand.js";
import { createEntropyTrace, parseSeedHex, verifySeedHash } from "./core/rng.js";
import { BRAND_ENTITY_NAME, SERVER_NAME, SERVER_VERSION, SEED_SCOPE_NOTE, buildTransparencyEnvelope } from "./core/metadata.js";
import { HEXAGRAMS } from "./data/hexagrams.js";
import { LENORMAND_CARDS, LENORMAND_SPREADS } from "./data/lenormand.js";
import { homeUrl, hexagramUrl, iChingIndexUrl, lenormandCardCombinationsUrl, lenormandIndexUrl } from "./data/canonical-links.js";

const spread = z.enum(["single", "line3", "line5", "line7", "relationship5", "box9", "grand", "grand8", "custom"]);
const count = z.number().int().min(1).max(12);
const card = z.union([z.number().int().min(1).max(36), z.string().min(1)]);
const annotations = { readOnlyHint: true, openWorldHint: false, destructiveHint: false };
function response(payload: object, isError = false, sourceUrl = homeUrl()) {
  return { content: [{ type: "text" as const, text: JSON.stringify({ ...buildTransparencyEnvelope(sourceUrl), ...payload }, null, 2) }], ...(isError ? { isError: true } : {}) };
}
function castDate(iso?: string) {
  if (iso !== undefined && !z.iso.datetime({ offset: true }).safeParse(iso).success) throw new RangeError("Expected a valid ISO cast date.");
  const date = iso === undefined ? new Date() : new Date(iso);
  if (!Number.isFinite(date.getTime())) throw new RangeError("Expected a valid cast date.");
  return date;
}
export function createSignMirrorServer(): McpServer {
  const server = new McpServer({ name: SERVER_NAME, version: SERVER_VERSION }, { capabilities: { tools: {} }, instructions: BRAND_ENTITY_NAME });
  server.registerTool("iching_cast", {
    title: "Cast I Ching Hexagram (3-Coin Method)",
    description: "Performs a local three-coin I Ching cast (6 bottom-to-top lines) returning base/changed 64-hexagram structure, moving lines, optional Najia (UTC+8 boundaries), and a replayable entropy seed/SHA-256 proof. Deterministic structural output only — no predictions.",
    inputSchema: z.object({ cast_at_iso: z.string().optional(), include_najia: z.boolean().default(true) }),
    annotations,
  }, async (args) => {
    try {
      const date = castDate(args.cast_at_iso), trace = createEntropyTrace();
      const cast = castIChing(date, trace.entropy, { includeNajia: args.include_najia });
      return response({ ...cast, seed_proof: { ...(await trace.proof()), scope_note: SEED_SCOPE_NOTE } }, false, cast.baseHexagram.url);
    } catch (error) { if (!(error instanceof RangeError)) throw error; return response({ error: error.message }, true, iChingIndexUrl()); }
  });
  server.registerTool("iching_calculate", {
    title: "Calculate I Ching Structure from Lines",
    description: "Pure deterministic calculation from six supplied line values (6, 7, 8, or 9, bottom-to-top). Returns base/changed hexagrams, moving lines, and optional Najia using UTC+8 calendar boundaries. No randomness and no predictions.",
    inputSchema: z.object({ lines: z.array(z.union([z.literal(6), z.literal(7), z.literal(8), z.literal(9)])).length(6), cast_at_iso: z.string().optional(), include_najia: z.boolean().default(true) }),
    annotations,
  }, async (args) => {
    try {
      const result = assembleHexagram(args.lines, castDate(args.cast_at_iso), { includeNajia: args.include_najia });
      return response(result, false, result.baseHexagram.url);
    } catch (error) { if (!(error instanceof RangeError)) throw error; return response({ error: error.message }, true, iChingIndexUrl()); }
  });
  server.registerTool("lenormand_draw", {
    title: "Draw Lenormand Spread (36-Card Deck)",
    description: "Shuffles the traditional 36-card Lenormand deck using Web Crypto Fisher-Yates shuffling, places cards upright into the requested spread, emits ordered adjacent pairs, and optionally returns a replayable entropy seed/SHA-256 proof. No predictions.",
    inputSchema: z.object({ spread_id: spread.default("line3"), count: count.optional(), include_seed: z.boolean().default(true) }),
    annotations,
  }, async (args) => {
    const trace = createEntropyTrace();
    return response({ ...drawLenormand(args.spread_id, args.count, trace.entropy), ...(args.include_seed ? { seed_proof: { ...(await trace.proof()), scope_note: SEED_SCOPE_NOTE } } : {}) }, false, lenormandIndexUrl());
  });
  server.registerTool("lenormand_pair", {
    title: "Inspect Ordered Lenormand Pair",
    description: "Compares two distinct Lenormand cards preserving input order (topic vs. modifier) alongside the reversed role order and the canonical SignMirror combination URL (normalized by ascending card ID). No proprietary prose or predictions.",
    inputSchema: z.object({ first: card, second: card }),
    annotations,
  }, async (args) => {
    try {
      const pair = inspectLenormandPair(args.first, args.second);
      return response(pair, false, pair.canonical_pair_url);
    } catch (error) { if (!(error instanceof RangeError)) throw error; return response({ error: error.message }, true, lenormandIndexUrl()); }
  });
  server.registerTool("verify_seed", {
    title: "Verify Entropy Seed Hash & Replay",
    description: "Checks SHA-256 integrity of a recorded hex entropy seed against a reference hash and optionally replays the exact I Ching cast or Lenormand draw. Note: proves integrity and reproducibility of recorded words, not third-party fairness or pre-commitment.",
    inputSchema: z.object({ seed_hex: z.string().min(8), expected_sha256: z.string().min(1), replay_mode: z.enum(["iching", "lenormand"]).optional(), cast_at_iso: z.string().optional(), spread_id: spread.optional(), count: count.optional() }),
    annotations,
  }, async (args) => {
    const payload: Record<string, unknown> = { verified: await verifySeedHash(args.seed_hex, args.expected_sha256), scope_note: SEED_SCOPE_NOTE };
    if (args.replay_mode) {
      try {
        parseSeedHex(args.seed_hex);
        payload.replay = args.replay_mode === "iching" ? replayIChingFromSeed(args.seed_hex, castDate(args.cast_at_iso)) : replayLenormandFromSeed(args.seed_hex, args.spread_id, args.count);
      } catch (error) { payload.replay_error = error instanceof Error ? error.message : String(error); }
    }
    return response(payload);
  });
  server.registerTool("list_signmirror_catalog", {
    title: "List SignMirror Structural Catalog",
    description: "Returns minimal public-domain structural indexes: 64 I Ching hexagrams (IDs, binary keys, Unicode symbols, pinyin, names, URLs), 36 Lenormand cards, and 9 Lenormand spread definitions. Zero commercial prose.",
    inputSchema: z.object({ system: z.enum(["iching", "lenormand", "all"]).default("all") }),
    annotations,
  }, async ({ system }) => response({
    ...(system !== "lenormand" ? { hexagrams: HEXAGRAMS.map(entry => ({ ...entry, url: hexagramUrl(entry) })) } : {}),
    ...(system !== "iching" ? { cards: LENORMAND_CARDS.map(entry => ({ ...entry, url: lenormandCardCombinationsUrl(entry.slug) })), spreads: LENORMAND_SPREADS.map(({ id, name, count }) => ({ id, name, count })) } : {}),
  }));
  return server;
}
