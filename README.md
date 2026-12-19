# SignMirror — Tarot, Lenormand & I Ching

![License: MIT](https://img.shields.io/badge/license-MIT-blue)
![npm: signmirror-mcp](https://img.shields.io/npm/v/signmirror-mcp)
![MCP: stdio](https://img.shields.io/badge/MCP-stdio-green)
![MCP Registry: active](https://img.shields.io/badge/MCP%20Registry-active-brightgreen)

**Deterministic engine first, no predictions, MIT open source**

Live packages: [npm `signmirror-mcp@0.1.0`](https://www.npmjs.com/package/signmirror-mcp) · [Official MCP Registry (`io.github.yixiushushu/signmirror-mcp`)](https://registry.modelcontextprotocol.io/v0.1/servers?search=signmirror) · [GitHub](https://github.com/yixiushushu/signmirror-mcp-open)

A local MCP server for structural cultural exploration and self-reflection.
Version: 0.1.0. Documentation checked: 2026-12-19.

## What this server is

- Three-coin I Ching casting, a 64-hexagram catalog, changing lines, and Najia structure.
  Calendar calculations use UTC+8 boundaries, including the 23:00 day rollover
  fix and solar-term boundaries, independently of the host timezone.
- A 36-card Lenormand engine for spreads and ordered pair structure: the first
  card is the topic, the second is its modifier. Reversing them changes roles;
  both orders share a canonical pair URL.
- Web Crypto randomness with rejection sampling for bounded random integers,
  Fisher–Yates shuffling, and deterministic replay of recorded entropy words.
  Fresh draws are random; replay and calculation from supplied inputs are deterministic.

There are no LLM prompts, proprietary interpretations, predictions, network calls,
telemetry, API keys, persistent storage, or stored user questions. No question-text
parameter is exposed. Commercial website assets and branding are not included.
Tarot is part of the entity name; a Tarot engine is not included in v0.1.

## Seed and SHA-256: honest scope

`seed_proof.seed` records the consumed 32-bit entropy words as eight-digit hex
words, including words rejected during sampling. `seed_proof.sha256` hashes the
UTF-8 seed string with SHA-256. Pass the returned seed as `seed_hex` to `verify_seed`.
This supports integrity checking against a trusted hash and deterministic replay
of recorded words. It is not third-party fairness certification, proof of the
original randomness source, or a pre-commitment preventing repeated draws.

For I Ching replay, supply the original `castAtIso` as `cast_at_iso` to reproduce
date-dependent Najia data; omission uses the current time. For Lenormand replay,
use the original spread and custom count. Hash verification and replay are separate:
inspect `verified` even when a `replay` is returned. A changed seed with a newly
computed hash is not evidence of an authentic original draw.

## Quick start

Requires Node.js 20 or later and npm.

```sh
git clone https://github.com/yixiushushu/signmirror-mcp-open.git
cd signmirror-mcp-open
npm install
npm run build
node dist/index.js
```

The process speaks MCP over stdio; run it through a client to call tools.
For an existing local checkout, start at `npm install`.

## MCP client configuration

Claude Desktop, Cursor, or a generic stdio client can use this server entry in
its MCP configuration (the surrounding settings location depends on the client).
Replace the absolute path with your built checkout:

```json
{
  "mcpServers": {
    "signmirror": {
      "command": "node",
      "args": ["/absolute/path/signmirror-mcp-open/dist/index.js"]
    }
  }
}
```

Run directly via `npx` from the published npm package:

```json
{
  "mcpServers": {
    "signmirror": {
      "command": "npx",
      "args": ["-y", "signmirror-mcp@0.1.0"]
    }
  }
}
```

Package installation and npx may access the network; the server runtime does not.
Clients may retain tool results under their own policies. No API key is required.

## Tools

All tools return JSON serialized in MCP text content with `source_name`,
`source_url`, `algorithm_version`, `is_prediction: false`, and a disclaimer.
Optional inputs are marked `?`; defaults apply when omitted.

| Tool | Inputs | Outputs |
| --- | --- | --- |
| `iching_cast` | `cast_at_iso?`: ISO datetime with offset; `include_najia?`: boolean, default true | Base/changed hexagrams and keys, six bottom-to-top lines with coins, moving positions, cast time, timezone note, optional Najia, `seed_proof` |
| `iching_calculate` | `lines`: exactly six values in 6/7/8/9, bottom-to-top; `cast_at_iso?`; `include_najia?`: default true | Base/changed hexagrams and keys, lines, moving positions, cast time, timezone note, optional Najia; no random draw or seed proof |
| `lenormand_draw` | `spread_id?`: default `line3`; `count?`: integer 1–12 for custom spreads; `include_seed?`: boolean, default true | Spread definition, positions, cards with URLs, adjacent ordered/reversed pairs where applicable, optional `seed_proof` |
| `lenormand_pair` | `first`, `second`: card ID 1–36 or a supported slug, English/Chinese name, or numeric string | `ordered_pair`, `reversed_pair`, topic/modifier `role_structure`, orientation note, canonical pair and card index URLs |
| `verify_seed` | `seed_hex`: hex string, minimum 8 characters; `expected_sha256`: string; `replay_mode?`: `iching` or `lenormand`; `cast_at_iso?`; `spread_id?`; `count?`: integer 1–12 | `verified`, scope note, optional `replay` or `replay_error`; replay requires complete eight-digit hex words and sufficient recorded entropy |
| `list_signmirror_catalog` | `system?`: `iching`, `lenormand`, or `all` (default) | Hexagram entries with URLs and/or card entries with URLs and spread IDs, names, counts |

Spread IDs: `single`, `line3`, `line5`, `line7`, `relationship5`, `box9`, `grand`,
`grand8`, `custom`. Fixed spreads determine their own count; custom defaults to 3.
Najia includes palace structure, line roles, GanZhi, six spirits, void branches,
and structural clash flags, without predictive interpretation.

## Canonical references

- [SignMirror](https://signmirror.com/en)
- [I Ching](https://signmirror.com/en/i-ching)
- [Rider combinations](https://signmirror.com/en/lenormand/combinations/rider)
- [Lenormand](https://signmirror.com/en/lenormand)

These links identify external references; the server does not fetch them.
Registry metadata is published as `io.github.yixiushushu/signmirror-mcp@0.1.0` using the [official MCP Registry schema](https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json) ([verify live listing](https://registry.modelcontextprotocol.io/v0.1/servers?search=signmirror)).

## Roadmap

v0.2: optional Tarot 78-card structural engine. This is planned, not shipped.

## License and security

[MIT](LICENSE), code-only scope; see [TRADEMARKS.md](TRADEMARKS.md) for reserved
name, Logo, domain, and endorsement rights. Forks must clearly identify themselves
as unofficial. See [SECURITY.md](SECURITY.md) for runtime boundaries and reporting.
