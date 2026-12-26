// Remove duplicate from an array

let array = [1, 2, 2, 3, 1, 8, 9, 3, 1, 9, 4, 5, 8, 8];

// const removeDuplicate = (array) => {
//   let obj = {};
//   let uniqueArray = [];
//   for (let i = 0; i < array.length; i++) {
//     if (obj[array[i]] == undefined) {
//       obj[array[i]] = true;
//       uniqueArray.push(array[i]);
//     }
//   }
//   return uniqueArray;
// };

const removeDuplicate = (array) => {
  return [...new Set(array)];
};

console.log(removeDuplicate(array));
