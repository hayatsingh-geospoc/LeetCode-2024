let str =
  'Dear hayat you are the best i have to clear the interview at any cost';

let reverseString = (str) => {
  let revStr = str.split(' ');
  let newStrArray = '';
  for (let i = revStr.length - 1; i > 0; i--) {
    newStrArray = newStrArray + revStr[i] + ' ';
  }
  return newStrArray;
};

console.log(reverseString(str));

// let reverseString = (str) => {
//   if (str.length === 1) {
//     return str;
//   }
//   if (str.length === '') {
//     return '';
//   }
//   let arrStr = str.split(' ');
//   let reverseString = arrStr.map((data) => {
//     return data.split('').reverse().join('');
//   });
//   return reverseString;
// };

// console.log(reverseString(str));
// cde23
// second approachx

// let arrStr = str.split('');
// console.log(arrStr);

// let tempArr = [];

// for (let i = arrStr.length; i >= 0; i--) {
//   console.log(arrStr[i]);
//   v.push(arrStr[i]);
// }

// console.log(tempArr);
