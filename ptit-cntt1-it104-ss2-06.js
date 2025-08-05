function checkEndString(longStr, shortStr) {
  return longStr.endsWith(shortStr);
}

console.log(checkEndString("hello world", "world"));
console.log(checkEndString("javascript", "script"));
console.log(checkEndString("frontend", "end"));
console.log(checkEndString("frontend", "start"));
