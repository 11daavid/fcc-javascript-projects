# Palindrome Checker

Checks whether a given string is a palindrome - spelled the same forward and backward - after removing all non-alphanumeric characters (punctuation, spaces, symbols) and normalizing case.

## Approach

1. Use a regex (`/[a-z]+[0-9]+|[a-z]+|[0-9]+/ig`) with `.match()` to extract only the letter/digit "chunks" from the string, discarding everything else, then join them into one continuous string.
2. Build two lowercase copies of that string: one built forward (`push`) and one built in reverse (`unshift`).
3. Compare the forward and reversed copies - if they're equal, the string is a palindrome.

## What I learned

- `.match()` returns an array of matches, so you need `.join('')` to turn it back into a single string before comparing.
- Lowercasing must happen **before** comparison, otherwise mixed-case input like `"RaceCar"` fails even though it is a palindrome.
- Spaces must be stripped along with punctuation - not just punctuation alone - or the comparison breaks on multi-word inputs.
