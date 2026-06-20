const nestedArr = [1, [2, [3, 4]], 5];
console.log(nestedArr.flat(Infinity)); // Output: [1, 2, 3, 4, 5]