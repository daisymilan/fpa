# Guides cite only official sources that were checked

- **Date:** 2026-12-17
- **Decided by:** Not confirmed. Proposed in the 2026-12-16 audit (finding F-03); the user asked on 2026-12-17 to "fix everything that needed to be fixed".
- **Status:** Superseded by [2026-12-18-name-non-official-sources.md](2026-12-18-name-non-official-sources.md)

## Context
The guides make legal and numeric claims (PD 1096, RA 9266, the SPP fee documents, CBAO and BFP requirements, cost ranges) but named no source. Readers, search engines and AI assistants trust a claim more when they can check it.

## Decision
Each guide has an optional `sources` list (lib/guides.ts, shown under "Sources" and as `citation` in the Article schema). A source goes in only if:
- it is an official text or the publisher's own page (government office, law text, professional body), and
- someone opened it and checked that it says what the guide says.

## Why
A wrong or unsupporting source is worse than none. Turned down: linking news articles or other firms' blogs, and adding sources without reading them.

## What it means in practice
- When a guide's claim changes, re-check its sources and update the guide's `updated` date.
- Figures with no official source (for example the cost per square metre ranges) are labelled as the firm's estimates or need the owner to name where they come from.
- Check the links still work when a guide is reviewed.
