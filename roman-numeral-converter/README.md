# Roman Numeral Converter

Converts a given number into its Roman numeral equivalent.

## Approach

1. List every Roman numeral value from largest to smallest, including the "subtractive" shorthand forms (`CM` for 900, `CD` for 400, `XC` for 90, etc.) alongside the "plain" ones - as pairs of `[value, symbol]`.
2. Walk through that list from the largest value down to the smallest.
3. For each value, while the remaining number is still greater than or equal to it, subtract it and append its symbol - repeating as many times as needed before moving to the next, smaller value.
4. Join all the appended symbols into the final string.

## What I learned

- Including the subtractive pairs (`CM`, `CD`, `XC`, `XL`, `IX`, `IV`) directly in the lookup table - in the correct descending order - avoids needing any special-case logic for "4s and 9s" in Roman numerals; the greedy loop handles it automatically as long as the table is ordered correctly.
- A `while` loop (not `if`) is needed inside the `for`, since a single value like `1000` ("M") might need to be subtracted multiple times in a row (e.g. `3000` → `"MMM"`).
