# Schema Management

The contract is the foundation: schemas precede code, and every persisted artifact validates before write. This document specifies how schemas are authored, versioned, and migrated.

For the broader architecture context, see [`overview.md`](overview.md) and [ADR 0001](decisions/0001-one-repo-two-modules.md). For the stack choices, see [ADR 0004](decisions/0004-typescript-bun-workspaces.md).

---

## Source Of Truth: Zod First

Zod schemas in `packages/contract/src/` are the single source of truth. TypeScript types and JSON Schemas are both derived.

```typescript
// packages/contract/src/substrate-node.ts
import { z } from "zod"

export const SubstrateNodeSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+(\.[a-z0-9-]+)*$/),
  schema_version: z.string(),
  content_hash: z.string().optional(),
  external_ids: ExternalIdsSchema.optional(),
  title: z.string(),
  // ... rest of fields
})

export type SubstrateNode = z.infer<typeof SubstrateNodeSchema>
```

A build step in `packages/contract/` emits JSON Schema:

```bash
bun run --filter contract build
# writes /contract/schema/substrate-node.schema.json
# writes /contract/schema/reference.schema.json
# ... one per Zod schema
```

The emitted JSON Schemas are the **language-agnostic contract** that any future consumer (Python, Rust, an external federation partner) would use. They are committed to the repo so consumers don't need to build `packages/contract` to read them.

### Why Zod First

- One schema definition serves three needs: runtime validation, TypeScript types, JSON Schema.
- No drift between TS types and validation rules.
- Zod is a superset of JSON Schema for the things we care about (string formats, refinements, branded types).
- LLM structured-output APIs consume the emitted JSON Schemas directly (Anthropic tool-use, OpenAI structured outputs).

### What Lives Where

```
packages/contract/
├── src/
│   ├── substrate-node.ts            ← Zod + derived type
│   ├── reference.ts
│   ├── contributor.ts
│   ├── learner-profile.ts
│   ├── learner-state.ts
│   ├── plan.ts
│   ├── proposal.ts
│   ├── external-ids.ts              ← shared sub-schema
│   ├── migrations/                  ← see below
│   └── index.ts                     ← re-exports
├── package.json
└── tsconfig.json

contract/                            ← repo root, committed
├── schema/
│   ├── substrate-node.schema.json   ← generated, committed
│   ├── ...
│   └── _meta.json                   ← schema_version → file map
├── examples/
│   ├── substrate-node.example.yaml
│   └── ...
└── VERSION                          ← single semver string
```

---

## Versioning: Strict Semver

`/contract/VERSION` contains a single semver string. Every Zod schema's `schema_version` field declares the version it conforms to. Validation refuses artifacts whose `schema_version` is incompatible with the current contract.

### What Changes Trigger Which Bump

| Change | Bump |
|---|---|
| Add a new schema (e.g., new artifact type) | **Minor** |
| Add an optional field | **Minor** |
| Add a value to an enum | **Minor** |
| Make an optional field required | **Major** |
| Remove a field | **Major** |
| Rename a field | **Major** |
| Change a field's type | **Major** |
| Remove a value from an enum | **Major** |
| Tighten a refinement (e.g., new regex) | **Major** if it would reject existing valid artifacts; **Minor** otherwise |
| Loosen a refinement | **Minor** |
| Update a description, example, or comment | **Patch** |
| Refactor Zod without semantic change | **Patch** |

When in doubt, bump higher. Cheap.

### Pre-1.0 Behavior

During pilot, the contract is `0.x`. Pre-1.0 conventions:
- Minor bump = breaking change (per semver pre-1.0 rules)
- Patch bump = additive or descriptive
- We still write migrations for breaking changes

Move to 1.0 when the schema has been stable through one full pilot loop without breaking changes.

### Declaring The Version In An Artifact

Every persisted artifact carries its own `schema_version`:

```yaml
# library/substrate/nodes/.../rag-and-retrieval.yaml
id: ai-engineering.rag-and-retrieval
schema_version: "0.3"
content_hash: "sha256:..."
# ...
```

The validator looks up `schema_version` in `/contract/schema/_meta.json` to find the right schema file. Artifacts written before a migration carry their original version; the migration tool upgrades them.

---

## Migrations: One-Shot Scripts

Every breaking change ships with a migration script. Scripts are TypeScript files in `packages/contract/src/migrations/`.

### File Naming

```
packages/contract/src/migrations/
├── 0.1-to-0.2.ts
├── 0.2-to-0.3.ts
├── 0.3-to-1.0.ts
└── index.ts                         ← registry
```

### Migration Shape

```typescript
// packages/contract/src/migrations/0.2-to-0.3.ts
import type { Migration } from "./types"

export const migration_0_2_to_0_3: Migration = {
  from: "0.2",
  to: "0.3",
  description: "Add required `tier` field to substrate-node; default to 0 for existing nodes.",

  appliesTo: ["substrate-node"],

  // Pure function: takes the old YAML object, returns the new one.
  // Must be idempotent: applying twice = applying once.
  transform: (artifact: unknown) => {
    const node = artifact as Record<string, unknown>
    if (node.schema_version !== "0.2") return artifact
    return {
      ...node,
      schema_version: "0.3",
      tier: node.tier ?? 0,
    }
  },

  // Optional: validate the result against the new schema.
  validate: true,
}
```

### CLI

```bash
# Dry run — show what would change, write nothing
learning-fleet contract migrate --from 0.2 --to 0.3 --dry-run

# Apply migration in-place
learning-fleet contract migrate --from 0.2 --to 0.3

# Migrate across multiple bumps in sequence
learning-fleet contract migrate --to 1.0

# Migrate a single file
learning-fleet contract migrate library/substrate/nodes/.../rag-and-retrieval.yaml --to 0.3
```

The migration runner:
1. Reads `/contract/VERSION` to know the current target
2. Finds all artifacts under `/library/`
3. Reads each artifact's `schema_version`
4. Walks the migration chain from artifact version to target version
5. Applies migrations in order, validating after each step
6. Writes the result back (or prints diff for `--dry-run`)
7. Reports per-file outcomes

### Migration Test Pattern

Every migration has a co-located test:

```typescript
// packages/contract/src/migrations/0.2-to-0.3.test.ts
import { test, expect } from "bun:test"
import { migration_0_2_to_0_3 } from "./0.2-to-0.3"

test("adds tier=0 when missing", () => {
  const before = { schema_version: "0.2", id: "x", title: "X" }
  const after = migration_0_2_to_0_3.transform(before)
  expect(after).toMatchObject({ schema_version: "0.3", tier: 0 })
})

test("preserves existing tier value", () => {
  const before = { schema_version: "0.2", id: "x", title: "X", tier: 3 }
  const after = migration_0_2_to_0_3.transform(before)
  expect(after).toMatchObject({ tier: 3 })
})

test("is idempotent on already-migrated artifacts", () => {
  const node = { schema_version: "0.3", id: "x", title: "X", tier: 2 }
  expect(migration_0_2_to_0_3.transform(node)).toEqual(node)
})

test("ignores artifacts of other versions", () => {
  const node = { schema_version: "0.1", id: "x", title: "X" }
  expect(migration_0_2_to_0_3.transform(node)).toEqual(node)
})
```

---

## How Consumers Read Versioned Artifacts

Consumers in `packages/substrate/`, `packages/learner-os/`, etc. always:

1. Read the artifact
2. Check `artifact.schema_version` against the current contract version
3. If matched: parse with the current Zod schema
4. If mismatched: either fail-fast or invoke the migration runner inline (configurable)

```typescript
// packages/substrate/src/repository.ts (sketch)
async getNode(id: NodeId): Promise<SubstrateNode> {
  const raw = await this.fs.readYaml(this.pathFor(id))
  const declaredVersion = raw.schema_version
  const currentVersion = await this.contract.currentVersion()

  if (declaredVersion !== currentVersion) {
    if (this.config.autoMigrate) {
      const migrated = await this.contract.migrate(raw, currentVersion)
      // Note: not auto-saved; explicit `migrate` command does that.
      return SubstrateNodeSchema.parse(migrated)
    }
    throw new SchemaVersionMismatch(id, declaredVersion, currentVersion)
  }

  return SubstrateNodeSchema.parse(raw)
}
```

Pilot default: **fail-fast on mismatch**. Forces you to run the migration explicitly. After pilot, consider `autoMigrate: true` for read-only flows like the bookshelf renderer.

---

## What This Buys Us

- **Single source of truth** — Zod schemas, with TS and JSON Schema both derived. No drift.
- **Breaking changes are explicit and reviewable** — every major bump is a migration script committed alongside the schema change. Reviewer sees both.
- **Migration safety** — migrations are pure functions with tests; idempotent; dry-runnable.
- **Future-language interop** — JSON Schemas in `/contract/schema/` are language-agnostic. A future Python consumer reads them, validates against the same contract.
- **Federation readiness** — when the substrate eventually becomes a public good, the schema versioning + migration mechanism is exactly what federation partners need to sync deltas.

---

## What This Does NOT Do (Yet)

- **No schema evolution UI** — pilot is a CLI affair.
- **No automatic backward-compat checks** — a CI check that fails on accidental breaking changes (without a corresponding migration) is post-pilot.
- **No multi-version readers** — consumers handle one version at a time. If we needed to support N versions simultaneously (e.g., long-running federated peers), we'd revisit.

These are explicit non-goals for pilot. Add when needed.

---

## Cross-References

- [ADR 0004](decisions/0004-typescript-bun-workspaces.md) — stack and Zod source-of-truth decision
- [`repo-layout.md`](repo-layout.md) — where `packages/contract/` sits and what depends on it
- [`../substrate/node-schema.md`](../substrate/node-schema.md) — the substrate node's actual schema
- [`overview.md`](overview.md) — the contract's role between modules
