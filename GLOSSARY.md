# Glossary

- **Finite field**: numbers 0 to p-1 where every operation wraps around mod a prime p.
- **p (BN254)**: the specific 77-digit prime circom uses by default.
- **Inverse**: the number that multiplies with x to give 1, for example 4 is the inverse of 2 mod 7.
- **Signal**: a variable in a circom circuit. Every signal gets a value in the witness.
- **Constraint**: an equation the verifier checks, at most one multiplication of signals (quadratic).
- **R1CS**: the list of all of a circuit's constraints, saved as a `.r1cs` file.
- **Witness**: the prover's full set of signal values, saved as a `.wtns` file.
- **Under-constrained**: the constraints allow more than one witness for the same inputs, so the prover can pick a false output.
- **Negative test**: a test that feeds in a dishonest witness and expects the circuit to reject it.
- **Dev dependency**: a package needed to build or test the project, not to run it.
- **Lockfile**: `pnpm-lock.yaml`, which records the exact version of every installed package.
- **Type stripping**: Node running a `.ts` file by deleting the type annotations, with no compile step.
