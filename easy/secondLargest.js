let array = [10, 5, 9, 2, 8];

const secLargest = (array) => {
  if (!Array.isArray(array) || array.length < 2) {
    return null;
  };

  let largest = -Infinity;
  let second = -Infinity;
  for (let i = 0; i < array.length; i++) {
    if (array[i] > largest) {
      second = largest;
      largest = array[i];
    } else if (array[i] > second && array[i] !== largest) {
      second = array[i];
    }
  }
  return second;
};

console.log(secLargest(array));
