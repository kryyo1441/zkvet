pragma circom 2.0.0;

// The ATTACKER's copy. Same constraints as iszero_buggy, different hint.
// The hint is not part of the R1CS, so the verifier can't tell the difference.
template IsZero() {
    signal input in;
    signal output out;
    signal inv;

    inv <-- 0;                      // the lie: always pick inv = 0
    out <== -in * inv + 1;          // constraint 1 (identical)
}

component main = IsZero();
