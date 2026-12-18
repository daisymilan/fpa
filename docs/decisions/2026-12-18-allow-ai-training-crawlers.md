# AI training crawlers stay allowed

- **Date:** 2026-12-18
- **Decided by:** The user, on 2026-12-18 ("Yes" to keep letting them read the site)
- **Status:** Decided

## Context
Some sites block crawlers that collect pages to train AI models (such as GPTBot and ClaudeBot), while still allowing AI search crawlers. The audit (V-04) asked which policy FPA wants.

## Decision
Allow all crawlers. robots.txt (app/robots.ts) stays `User-Agent: * / Allow: /`.

## Why
The firm wants to be known and described correctly by AI assistants, and nothing on the site is private.

## What it means in practice
Don't add crawler blocks to robots.txt or the firewall without asking.
