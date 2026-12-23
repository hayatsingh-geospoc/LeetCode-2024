// Two sum problem

let twoSum = (array, target) => {
  let obj = {};
  for (let i = 0; i <= array.length; i++) {
    const remaining = target - array[i];
    if (obj[remaining] != undefined) {
      return [obj[remaining], i];
    }
    obj[array[i]] = i;
  }
};

let array = [3, 7, 5, 15];
let target = 8;

console.log(twoSum(array, target));
