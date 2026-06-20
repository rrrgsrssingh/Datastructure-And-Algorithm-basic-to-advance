 arr=[1,2,3,4,5];

const sumofarray=(n)=>{
   
    if(n==0){
        return arr[0];
    }
    return arr[n]+sumofarray(n-1);
}
const result=sumofarray(arr.length-1);
console.log(result);