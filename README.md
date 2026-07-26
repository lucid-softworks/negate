# @lucid-softworks/negate

Invert a boolean predicate while preserving its argument tuple.

```ts
import { negate } from "@lucid-softworks/negate";

const isEven = (value: number) => value % 2 === 0;
const isOdd = negate(isEven);
```
