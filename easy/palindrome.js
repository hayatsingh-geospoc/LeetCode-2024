// Palindrome number

const checkPalindrome = (data) => {
  const newData = data.toLowerCase();
  let reversed = newData.split('').reverse().join('');
  if (newData === reversed) {
    return 'its palindrome';
  } else {
    return 'Not an palindrome';
  }
};

let palindrome = 'Nitin';

console.log(checkPalindrome(palindrome));
