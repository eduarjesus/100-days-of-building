# Collection architecture

[Study guide](Home.md)

The curriculum is stored in one portable directory. Ten labs group 74 related exercises. Eight independent project candidates live in the standalone collection.

| Path relative to the root | Purpose |
| --- | --- |
| `README.md` | Chronological curriculum and collection links |
| `docs/` | Shared wiki, decisions and study routes |
| `labs/<lab>/<project>/` | Exercise with a stable project name |
| `standalone/<project>/` | Larger project or candidate for extraction |
| `scripts/` | Folder setup and offline checks |

Every project has its own README, a Spanish walkthrough in `Manual/README.md`, a brief in `docs/Brief.md`, a scenario in `examples/case.json`, manual acceptance criteria in `tests/Acceptance.md`, a reserved `src/` directory and a local ignore file.

## Planned dependencies

```mermaid
flowchart TD
  A["Host metrics"] --> H["Homelab Pulse"]
  B["Container status"] --> H
  C["Service checks"] --> H
  H --> D["Optional status LED"]
  E["Loan schedules"] --> F["Financial Scenario Lab"]
  G["Compound interest"] --> F
```

These arrows describe planned inputs. The exercises can be studied individually. Use fixtures in place of hardware or external services.
