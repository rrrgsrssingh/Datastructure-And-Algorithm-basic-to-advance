const arr=[1,2,3,4,5,6,7,9,1,10,7,8,6];
const dups=arr.filter((n,i)=>arr.indexOf(n)!==i);
console.log([...new Set(dups)]);