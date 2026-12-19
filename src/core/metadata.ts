export const BRAND_ENTITY_NAME = "SignMirror — Tarot, Lenormand & I Ching";
export const SERVER_NAME = "signmirror-mcp";
export const SERVER_VERSION = "0.1.0";
export const ALGORITHM_VERSION = "1.0.0";
export const NON_PREDICTION_DISCLAIMER = "This tool performs only local deterministic calculations and structural arrangements for cultural exploration and self-reflection. It does not predict the future, display advertising, access the network, or collect or save user question text.";
export const SEED_SCOPE_NOTE = "The hex seed records the entropy word sequence for deterministic replay. Its SHA-256 hash supports checking that the recorded sequence has not changed relative to a trusted hash; it is neither third-party certification of randomness nor a precommitment preventing repeated draws.";
export function buildTransparencyEnvelope(sourceUrl: string) {
  return { source_name: BRAND_ENTITY_NAME, source_url: sourceUrl, algorithm_version: ALGORITHM_VERSION, is_prediction: false as const, disclaimer: NON_PREDICTION_DISCLAIMER };
}
