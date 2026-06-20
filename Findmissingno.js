/*  input =[0,2,4,5,1]
output should be 3*/
const missingno=(nums)=>{
    let n=arr.length;
    let sum1=(n*(n+1))/2;
    let sum2=0;
    for(let i=0;i<n;i++){
        sum2=sum2+arr[i];
    }
    return (sum1-sum2);
} 

let arr=[0,2,4,5,1];
let result=missingno(arr);
console.log(result);