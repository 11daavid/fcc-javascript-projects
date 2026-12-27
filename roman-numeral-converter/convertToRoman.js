/**
 * freeCodeCamp - Roman Numeral Converter
 * Converts a given number into its Roman numeral equivalent.
 */
function convertToRoman(num) {
  let result = [];
  const roman = [
    [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"],
    [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]
  ];

  for (let i = 0; i < roman.length; i++) {
    while (num >= roman[i][0]) {
      num = num - roman[i][0];
      result.push(roman[i][1]);
    }
  }

  return result.join("");
}

// Example checks (see freeCodeCamp's test suite for the full list):
console.log(convertToRoman(36)); // "XXXVI"
console.log(convertToRoman(2));  // "II"
console.log(convertToRoman(3999)); // "MMMCMXCIX"

module.exports = convertToRoman;
