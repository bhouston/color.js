# VerifyScript study of Color.js

This study checks the annotated JavaScript functions in isolation. Other functions and their calls are outside the proofs.

Rounding lost small values, sign copying mishandled zero, and binary search overflowed at large offsets. Run `node verifyscript-repro.mjs` with Node 24 or newer to reproduce the observed behavior. The script passes when it observes the bug.

The study branch includes source refactors. Compare its behavior to a separate checkout of the unmodified base revision `f70892151238c0c3f34113b363ed088711ee6900` with `node verifyscript-equivalence.mjs ../base-checkout` (Node 24 or later).

With the [VerifyScript CLI](https://github.com/bhouston/verifyscript) on your path, run this command from the repository root.

```sh
vsc check --isolated --mixed -p verifyscript.tsconfig.json
```
