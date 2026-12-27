# Cash Register

Given a purchase price, the cash a customer paid, and the current contents of the cash drawer (`cid`), works out the correct change due - in the right denominations, highest to lowest - or reports that the drawer can't cover it.

## Approach

1. Calculate `changeDue = cash - price`.
2. Sum the drawer's total (`cidtotal`) and compare it to `changeDue` to pick a starting status: `INSUFFICIENT_FUNDS`, `CLOSED`, or `OPEN`.
3. Convert every dollar amount to **cents** (integers) before doing any further arithmetic, to avoid JavaScript's floating-point rounding errors (e.g. repeatedly subtracting `0.1` can drift to `0.09999999999999998`).
4. For `OPEN`, walk the denominations from highest (`ONE HUNDRED`) to lowest (`PENNY`), greedily taking as much of each as possible - capped by both the remaining amount owed *and* how much of that denomination is actually available in the drawer.
5. For `CLOSED`, return the entire drawer unchanged as `change`.
6. After the greedy pass, if `changeDue` never actually reached 0 (exact change wasn't achievable even though the drawer total looked sufficient), override the status to `INSUFFICIENT_FUNDS` with an empty `change` array.

## Bugs fixed along the way (and what they taught me)

- **`.slice(start, size)` instead of `.slice(start, start + size)`** - `.slice()`'s second argument is an end *index*, not a length.
- **Treating `bill` (denomination unit values) as infinite supply** - the loop needs a *second*, independent condition tracking how much of that denomination is actually left in `cid`, decremented alongside `changeDue`.
- **Off-by-one on that availability check** (`available > bill[i][1]` instead of `>=`) - excluded the very last usable coin/bill when the available amount was an exact multiple.
- **Concatenating name + amount with `+`** (`bill[i][0] + x`) instead of building a `[name, amount]` pair - `+` between a string and a number does string concatenation, not array construction.
- **Object property snapshots**: `let res = { status, change }` captures the *value* `change` had at that moment; reassigning the `change` variable afterwards doesn't retroactively update `res.change` - you have to reassign `res.change` directly.
- **Floating-point precision drift** from repeated decimal subtraction, fixed by converting all amounts to integer cents up front and only converting back to dollars when building the final output.
- **Running the distribution loop unconditionally**, even when status was already known to be `CLOSED` or `INSUFFICIENT_FUNDS` - needed early special-case handling for those two statuses instead of letting the generic distribution logic build the wrong `change` array.
