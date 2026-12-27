/**
 * freeCodeCamp - Telephone Number Validator
 * Validates US phone numbers in various formats, with or without
 * a leading country code (1), optionally separated by a space.
 */
function telephoneCheck(str) {
  // matches a leading "1" or "1 " (optional US country code)
  let optional = /^1\s|^1/g;

  // matches the 6 accepted US phone number formats
  let format = /^\d\d\d-\d\d\d-\d\d\d\d$|^\(\d{3}\)\d{3}-\d{4}$|^\(\d{3}\)\s\d{3}-\d{4}$|^\d{3}\s\d{3}\s\d{4}$|^\d{10}$/g;

  let arr = [];

  if (str.match(optional)) {
    // strip the country code (and the space after it, if present)
    // before checking against the format
    if (str[1] == " ") {
      for (let i = 2; i <= str.length - 1; i++) {
        arr.push(str[i]);
      }
      let str2 = arr.join("");
      return format.test(str2);
    } else {
      for (let i = 1; i <= str.length - 1; i++) {
        arr.push(str[i]);
      }
      let str2 = arr.join("");
      return format.test(str2);
    }
  } else {
    return format.test(str);
  }
}

// Example checks (see freeCodeCamp's test suite for the full list of 31 cases):
console.log(telephoneCheck("555-555-5555")); // true
console.log(telephoneCheck("1 555-555-5555")); // true
console.log(telephoneCheck("1(555)555-5555")); // true
console.log(telephoneCheck("5555555555")); // true
console.log(telephoneCheck("123**&!!asdf#")); // false

module.exports = telephoneCheck;
