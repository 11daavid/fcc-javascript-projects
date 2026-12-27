# Caesars Cipher

Decodes a string encoded with the ROT13 cipher - each letter is replaced with the letter 13 positions further along the alphabet, wrapping back to `A` after `Z`. Non-letter characters (spaces, punctuation) pass through unchanged.

## Approach

1. Keep an ordered array of the alphabet, so each letter's position (index) corresponds to its place in the alphabet.
2. For each character in the input string: if it's a letter (found in the alphabet array), find its index, add 13, and wrap back around with `% 26` if that goes past `Z` (index 25); then look up the shifted letter at that new index.
3. If the character isn't a letter (space, punctuation), push it through unchanged.
4. Join everything back into a single string.

## What I learned

- ROT13 is its own inverse: applying it twice returns the original text, since shifting by 13 twice is a shift by 26, which is a full loop back to the start.
- Using `indexOf()` on the alphabet array to convert a letter to a number, and back again with array indexing, avoids relying on character codes (`charCodeAt`/`fromCharCode`) entirely - simpler to reason about, even if slightly less efficient.
