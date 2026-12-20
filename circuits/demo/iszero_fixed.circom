pragma circom 2.0.0;

template IsZero() {
    signal input in;
    signal output out;
    signal inv;

    inv <-- in != 0 ? 1 / in : 0;   // hint for honest provers (not enforced)
    out <== -in * inv + 1;          // constraint 1
    in * out === 0;                 // constraint 2: if in != 0, forces out = 0
}

component main = IsZero();
