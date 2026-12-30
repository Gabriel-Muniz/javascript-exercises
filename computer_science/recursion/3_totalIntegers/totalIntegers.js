const totalIntegers = function (userInput) {
  let integersCount = 0;

  if (typeof userInput !== "object") return undefined;

  if (Object.prototype.toString.call(userInput) === "[object Object]") {
    return integersCount += objectHandler(userInput);
  }

  userInput.forEach((element) => {
    if (Object.prototype.toString.call(element) === "[object Object]") {
      return integersCount += objectHandler(element);
    }

    if (Number.isInteger(element)) {
      return integersCount++;
    }

    if (Array.isArray(element)) {
      return integersCount += totalIntegers(element);
    }
  });

  return integersCount;
};

function objectHandler(obj) {
  return totalIntegers(Array.from(Object.values(obj)));
}

// Do not edit below this line
module.exports = totalIntegers;
