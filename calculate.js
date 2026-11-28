// DEFINE
function calculate(a, b, c) {
  let result;

  if (c == "qoshish") result = a + b;
  else if (c == "ayirish") result = a - b;
  else if (c == "bolish") result = a / b;
  else if (c == "kopaytirish") result = a * b;

  return result;
}

module.exports = calculate;
