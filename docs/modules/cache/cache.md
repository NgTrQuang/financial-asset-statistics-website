# Module: Cache

## Purpose

Two-layer caching layer for asset price history, reducing redundant API calls and protecting free-tier rate limits.

- **Layer 1: Memory** (`Map`) — fastest access, cleared on page reload
- **Layer 2: localStorage** — persists across page reloads, same TTL

## Cache Key Format

```
asset:start:end
```

Example:

```
bitcoin:2025-01-01:2026-01-01
```

## Cache Durations

| Query type | TTL |
|---|---|
| Historical queries | 24 hours |
| Realtime price | 30 seconds (future) |

## localStorage Key Prefix

All localStorage entries use the prefix `fasw:` to avoid collisions with other apps.

Example: `fasw:bitcoin:2025-01-01:2026-01-01`

## Functions

| Function | Description |
|---|---|
| `buildCacheKey(assetId, start, end)` | Builds the cache key string |
| `cacheGet(key)` | Returns cached value or null if missing/expired |
| `cacheSet(key, value, ttl?)` | Stores a value with TTL (default 24h) |
| `cacheDelete(key)` | Removes a single entry |
| `cacheClear()` | Clears all entries |

## Main Flow

1. `fetchAssetHistory` in `api.js` calls `buildCacheKey(asset.id, start, end)`.
2. `cacheGet(key)` checks memory first, then localStorage.
3. On hit: deserialize entry, validate TTL, return cached `AssetSeries`.
4. On miss: fetch from provider, store result with `cacheSet(key, series)` in both layers.
5. Subsequent identical queries within 24 hours skip the API entirely.

## Storage

Dual-layer: in-memory `Map` + `localStorage`. Survives page reload.
All writes to localStorage are wrapped in `try/catch` to handle private-mode or storage-full scenarios gracefully.
