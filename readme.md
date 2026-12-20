# zkvet

Vet Circom circuits before you trust them.

Work in progress.

## Roadmap

Each phase is built on its own branch and merged into the main branch when it's done.

| Phase | Branch | What it adds |
|---|---|---|
| 0 | (main) | Workspace setup and an IsZero demo of an under-constrained bug |
| 1 | `phase-1-check` | `zkvet check`: compile, positive and negative witness tests, Circomspect, constraint count, grade |
| 2 | `phase-2-gen` | `zkvet gen`: wire known circuits together from a YAML spec, type-check the wiring, same output every time |
| 3 | `phase-3-add` | `zkvet add`: copy a vetted circuit in with a provenance header and a lockfile entry |
| 4 | `phase-4-registry` | Static registry of vetted circuits on GitHub, plus CI that runs `check` on all of them |
| 5 | `phase-5-audit` | `zkvet audit`: warn when a circuit you added has a known bug |

License: MIT
