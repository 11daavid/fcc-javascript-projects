/**
 * freeCodeCamp - Palindrome Checker
 * Returns true if the given string is a palindrome, ignoring
 * punctuation, case, and spacing. Otherwise, returns false.
 */
function palindrome(str) {
  let x = [];
  let y = [];
  let z = [];
  let regex = /[a-z]+[0-9]+|[a-z]+|[0-9]+/ig;

  // keep only alphanumeric "chunks", then join them into one continuous string
  x.push(...str.match(regex));
  x = x.join('');

  // build a lowercase forward copy (y) and a lowercase reversed copy (z)
  for (let i = 0; i < x.length; i++) {
    z.unshift(x[i].toLowerCase());
    y.push(x[i].toLowerCase());
  }
  z = z.join('');
  y = y.join('');

  if (z === y) {
    return true;
  } else {
    return false;
  }
}

// Example checks (see freeCodeCamp's test suite for the full list):
console.log(palindrome("eye")); // true
console.log(palindrome("race car")); // true
console.log(palindrome("not a palindrome")); // false
console.log(palindrome("A man, a plan, a canal. Panama")); // true
console.log(palindrome("0_0 (: /-\\ :) 0-0")); // true

module.exports = palindrome;
