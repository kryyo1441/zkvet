pragma circom 2.0.0;

// BUGGY on purpose: the line `in * out === 0;` is missing.
template IsZero() {
    signal input in;
    signal output out;
    signal inv;

    inv <-- in != 0 ? 1 / in : 0;   // hint for honest provers (not enforced)
    out <== -in * inv + 1;          // constraint 1
}

component main = IsZero();
