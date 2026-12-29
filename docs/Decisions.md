# Architecture decisions

[Study guide](Home.md)

## ADR 001 · Organize before splitting repositories

Keep the learning sequence navigable in one local tree. Standalone candidates can move into individual repositories once they have working demos. On extraction, replace parent links, add project-specific licensing and update the central index.

## ADR 002 · Use examples as specifications

Each JSON case contains a human-readable input, expected behavior and boundary case. Once the interface exists, translate these into typed test inputs and assertions. A successful structure check does not establish that an algorithm works.

## ADR 003 · Keep project identity stable

Use kebab-case names and track study order separately. D identifies a daily challenge, B a backlog entry and I an integration. Only the D series has assigned days.

## ADR 004 · License

The original code and instructional materials in this collection use the [MIT License](../LICENSE). Dependencies retain their own terms.
