# Lessons

## 1. Under-constrained circuits (2026-12-20)

Built: three versions of IsZero in `circuits/demo/`, a buggy one, the attacker's copy, and a fixed one.
Forged a witness for "5 is zero" and watched `snarkjs wtns check` accept it against the buggy rules
and reject it against the fixed ones.

Key ideas:
- All circuit math is mod p. -1 is p-1, and p itself is 0.
- The witness is the prover's whole worksheet. The verifier never sees it.
- `<--` computes a value but enforces nothing. `===` enforces. `<==` does both.
- circom splits a circuit into rules (.r1cs, which the verifier uses) and a worksheet filler (.wasm, which only the prover runs).
  An attacker can swap out the .wasm and the verifier can't tell.
- Passing tests on honest inputs proves nothing about soundness. You have to try dishonest witnesses.

My mistakes:
- Thought p could be any value. It's one fixed prime.
- Thought the verifier holds the witness. It's the prover.
- Thought 7 mod 7 stays 7. It wraps to 0.
- Predicted the buggy and evil circuits had different rules. They're byte-identical, because hints aren't rules.

Open questions:
- How should `zkvet check` pick which signals to tamper with, and with what values?

## 2. Monorepo scaffold (2026-12-21)

Built: pnpm workspace with one package, `packages/cli`, and a `zkvet check` stub.
Node 26 runs TypeScript directly (it strips the types), so there's no build step. `tsc` only type-checks.
