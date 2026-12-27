/**
 * freeCodeCamp - Caesars Cipher (ROT13)
 * Decodes a string encoded with the ROT13 cipher: each letter is
 * replaced by the letter 13 positions further along the alphabet
 * (wrapping back to the start after Z). Non-letter characters,
 * including spaces and punctuation, are left unchanged.
 */
function rot13(str) {
  const alphabet = ['A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z'];
  const res = [];
  let x;

  for (let i = 0; i < str.length; i++) {
    if (alphabet.indexOf(str[i]) >= 0) {
      x = alphabet.indexOf(str[i]);
      x = x + 13;
      if (x > 25) {
        x = x % 26;
      }
      res.push(alphabet[x]);
    } else {
      res.push(str[i]);
    }
  }

  return res.join("");
}

// Example checks (see freeCodeCamp's test suite for the full list):
console.log(rot13("SERR PBQR PNZC")); // "FREE CODE CAMP"
console.log(rot13("SERR CVMMN!")); // "FREE PIZZA!"
console.log(rot13("GUR DHVPX OEBJA SBK WHZCF BIRE GUR YNML QBT.")); // "THE QUICK BROWN FOX JUMPS OVER THE LAZY DOG."

module.exports = rot13;
