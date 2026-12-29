let found = false;

const contains = function (obj, expected) {
  const values = Object.values(obj);

  if (values.includes(expected)) return true;

  const nestedObjects = values.filter(
    (value) => typeof value === "object" && value !== null,
  );

  return nestedObjects.some((nestedObject) => contains(nestedObject, expected));
};

// Do not edit below this line
module.exports = contains;
