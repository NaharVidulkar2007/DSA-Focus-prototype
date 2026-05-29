---
name: Supabase env var naming for Vite apps
description: Correct env var names for Supabase in Vite (not process.env).
---

## Rule
In Vite apps, Supabase env vars must be prefixed with `VITE_` and accessed via `import.meta.env`, not `process.env`.

## Correct names
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`

## Why
Vite strips all env vars that don't start with `VITE_` from client bundles for security.

## Project-specific
- Supabase URL: `https://kctlymgyerqlimspfrja.supabase.co`
- Both vars are set in the shared environment.
