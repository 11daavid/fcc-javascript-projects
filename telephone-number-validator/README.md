# Telephone Number Validator

Checks whether a given string is a valid US telephone number. Accepts several formats (`555-555-5555`, `(555)555-5555`, `(555) 555-5555`, `555 555 5555`, `5555555555`), each optionally preceded by the US country code `1`, with or without a separating space.

## Approach

1. First check whether the string starts with an optional leading country code (`1` or `1 `) using a small regex.
2. If it does, strip exactly that prefix (1 character if no space follows, 2 characters if a space follows) and validate the remainder against the accepted formats.
3. If it doesn't, validate the whole string directly against the accepted formats.
4. The "accepted formats" regex combines all 6 valid patterns with `|` (alternation), each anchored with `^...$` so partial matches don't slip through.

## Bugs fixed along the way (and what they taught me)

- Unescaped parentheses in a regex meant to match literal `(` `)` characters - needed `\(` and `\)`.
- A regex literal split across multiple source lines, which silently breaks with a `SyntaxError` and fails *every* test, not just the one being worked on.
- Calling `.test()` on a string instead of on the regex (`str.test(regex)` vs `regex.test(str)`) - only regex objects have `.test()`.
- Assuming the country code prefix was always exactly 2 characters (`"1 "`) - broke on inputs like `"1(555)555-5555"` with no space after the `1`. Fixed by checking `str[1] === " "` to decide whether to strip 1 or 2 characters.
