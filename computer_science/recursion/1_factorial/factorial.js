const factorial = function (number) {
  if (number === 0) return 1;

  if (!Number.isInteger(number) || number < 0) return undefined;

  return number * factorial(number - 1);
};

// Do not edit below this line
module.exports = factorial;
